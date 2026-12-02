import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'
import { z } from 'zod'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.env.NODE_ENV === 'production'
const app = express()

const controlCharacter = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/
const textField = (max, fieldName) => z.string()
  .trim()
  .min(1, `${fieldName} is required`)
  .max(max, `${fieldName} is too long`)
  .refine(value => !controlCharacter.test(value), `${fieldName} contains unsupported characters`)

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(80, 'Name is too long')
    .regex(/^[A-Za-zÀ-ÿ .'-]+$/, 'Name format is invalid')
    .refine(value => !controlCharacter.test(value), 'Name contains unsupported characters'),
  email: z.string().trim().email('Email format is invalid').max(254),
  phone: z.string().trim().min(1, 'Phone is required').max(25, 'Phone is too long')
    .regex(/^[0-9+() -]+$/, 'Phone format is invalid')
    .refine(value => !controlCharacter.test(value), 'Phone contains unsupported characters'),
  location: z.string().trim().max(120).refine(value => !controlCharacter.test(value)),
  type: z.enum(['Residential', 'Commercial', 'Hospitality', 'Office', 'Other']),
  budget: z.string().trim().max(80).refine(value => !controlCharacter.test(value)),
  date: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
  message: textField(2000, 'Project details'),
  consent: z.literal(true, { errorMap: () => ({ message: 'Consent is required' }) }),
  website: z.string().trim().max(120).refine(value => value === '', 'Invalid submission'),
  turnstileToken: z.string().trim().max(2048).optional()
}).strict()

app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use((req, res, next) => {
  if (isProduction && req.secure !== true) {
    const host = req.get('host')
    if (host) return res.redirect(308, `https://${host}${req.originalUrl}`)
  }
  next()
})
app.use(helmet({
  hsts: isProduction ? { maxAge: 31536000, includeSubDomains: true, preload: true } : false,
  frameguard: { action: 'deny' },
  noSniff: true,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      imgSrc: ["'self'", 'https://images.unsplash.com', 'data:'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      scriptSrc: ["'self'", 'https://challenges.cloudflare.com'],
      connectSrc: ["'self'", 'https://challenges.cloudflare.com'],
      frameSrc: ["https://challenges.cloudflare.com"],
      ...(isProduction ? { upgradeInsecureRequests: [] } : {})
    }
  }
}))

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean)
app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true)
    if (allowedOrigins.includes(origin)) return callback(null, true)
    callback(new Error('Origin not allowed'))
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Accept'],
  maxAge: 600
}))
app.use(express.json({ limit: '12kb' }))

app.use('/api', (req, res, next) => {
  const origin = req.get('origin')
  if (origin) {
    if (!allowedOrigins.length && origin !== `http://localhost:${process.env.PORT || 8787}`) {
      if (!isProduction) return next()
    }
  }
  next()
})

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many enquiries. Please try again later.' }
})

async function verifyTurnstile(token, remoteIp) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    if (!isProduction) return true
    throw new Error('Bot protection is not configured')
  }
  if (!token) return false
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ secret, response: token, remoteip: remoteIp || '' }),
    signal: AbortSignal.timeout(5000)
  })
  if (!response.ok) return false
  const result = await response.json()
  return result.success === true
}

app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }))

app.post('/api/contact', contactLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ message: 'Please check the submitted fields and try again.' })
  }
  try {
    const verified = await verifyTurnstile(parsed.data.turnstileToken, req.ip)
    if (!verified) return res.status(400).json({ message: 'Security check failed. Please try again.' })

    if (isProduction) {
      if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.CONTACT_TO) {
        return res.status(503).json({ message: 'Enquiries are temporarily unavailable.' })
      }
    }

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      })
      const data = parsed.data
      await transporter.sendMail({
        from: process.env.CONTACT_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO,
        replyTo: data.email,
        subject: `Kemy project enquiry - ${data.type}`,
        text: [
          'New project enquiry',
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Location: ${data.location || 'Not provided'}`,
          `Project type: ${data.type}`,
          `Budget: ${data.budget || 'Not provided'}`,
          `Preferred date: ${data.date || 'Not provided'}`,
          '',
          'Project details:',
          data.message
        ].join('\n')
      })
    }
    return res.status(202).json({ message: 'Enquiry received.' })
  } catch {
    return res.status(500).json({ message: 'The enquiry could not be submitted.' })
  }
})

app.use('/api', (req, res) => res.status(404).json({ message: 'Not found.' }))
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError) return res.status(400).json({ message: 'Invalid request.' })
  if (err.message === 'Origin not allowed') return res.status(403).json({ message: 'Request not allowed.' })
  return res.status(500).json({ message: 'An unexpected error occurred.' })
})

if (isProduction) {
  app.use(express.static(path.join(__dirname, 'dist'), { dotfiles: 'deny', index: 'index.html' }))
  app.get('*splat', (req, res) => res.sendFile(path.join(__dirname, 'dist', 'index.html')))
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const port = Number(process.env.PORT || 8787)
  app.listen(port, '0.0.0.0', () => {
    console.log(`Secure API listening on port ${port}`)
  })
}

export default app
