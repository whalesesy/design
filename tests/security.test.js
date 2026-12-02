import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'

process.env.NODE_ENV = 'test'
process.env.ALLOWED_ORIGINS = 'http://localhost:5173'

const { default: app, contactSchema } = await import('../server.js')

async function withServer(run) {
  const server = http.createServer(app)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  try {
    await run(`http://127.0.0.1:${address.port}`)
  } finally {
    await new Promise(resolve => server.close(resolve))
  }
}

const validContact = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  phone: '+254700000000',
  location: 'Nairobi',
  type: 'Residential',
  budget: 'Not sure yet',
  date: '2027-01-15',
  message: 'Please help design a calm family home.',
  consent: true,
  website: '',
  turnstileToken: 'development'
}

test('server validation rejects HTML injection and control characters', () => {
  const result = contactSchema.safeParse({
    ...validContact,
    name: '<script>alert(1)</script>',
    message: 'Project\u0000details'
  })
  assert.equal(result.success, false)
})

test('server validation rejects oversized fields', () => {
  const result = contactSchema.safeParse({ ...validContact, message: 'x'.repeat(2001) })
  assert.equal(result.success, false)
})

test('server validation requires consent and rejects honeypot values', () => {
  assert.equal(contactSchema.safeParse({ ...validContact, consent: false }).success, false)
  assert.equal(contactSchema.safeParse({ ...validContact, website: 'spam' }).success, false)
})

test('API rejects malformed JSON and unauthorized origin', async () => {
  await withServer(async baseUrl => {
    const badJson = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:5173' },
      body: '{'
    })
    assert.equal(badJson.status, 400)

    const badOrigin = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' },
      body: JSON.stringify(validContact)
    })
    assert.equal(badOrigin.status, 403)
  })
})

test('API rejects missing consent and exposes no submitted values', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:5173' },
      body: JSON.stringify({ ...validContact, consent: false })
    })
    assert.equal(response.status, 400)
    const body = await response.text()
    assert.doesNotMatch(body, /Jane Doe|jane@example\.com/)
  })
})

test('contact abuse is rate limited', async () => {
  await withServer(async baseUrl => {
    let last
    for (let i = 0; i < 6; i++) {
      last = await fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:5173' },
        body: JSON.stringify(validContact)
      })
    }
    assert.equal(last.status, 429)
  })
})
