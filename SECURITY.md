# Kemy Interior Studio Security Report

## Vulnerabilities found

- The contact form used `mailto:`, which exposed customer-entered content to the browser/email client and had no server-side control.
- The frontend had no field limits, consent, bot protection or origin controls.
- No server-side validation, rate limiting or secure response handling existed.
- The application had no security headers or production HTTPS/HSTS configuration.
- npm reported known advisories in React Router, Zod and Nodemailer.

## Fixes implemented

- Replaced `mailto:` submission with `POST /api/contact`.
- Added React and Zod validation, character limits, strict allowed values, consent and a honeypot field.
- Added Cloudflare Turnstile verification in the frontend and server verification in production.
- Added server-side origin/CORS enforcement, JSON size limits, generic error responses and a 5-request-per-15-minute contact limiter.
- Added Helmet CSP and security headers; production redirects HTTP to HTTPS and enables HSTS.
- Added a privacy notice and explicit consent checkbox.
- Added text-only email delivery, with no HTML rendering or raw customer data in responses/logs.
- Updated React Router, Zod and Nodemailer to versions with no npm advisories.
- Added automated tests for input validation, XSS/control characters, limits, consent, honeypots, malformed JSON, origin authorization and rate limiting.

No dangerously inserted HTML is used in the React application.

## Backend configuration required

Copy `.env.example` to `.env` and configure:

- `VITE_TURNSTILE_SITE_KEY`: public Cloudflare Turnstile widget key.
- `TURNSTILE_SECRET_KEY`: server-only Turnstile secret.
- `ALLOWED_ORIGINS`: exact production origin(s), such as `https://your-domain.example`.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM`, `CONTACT_TO`: private SMTP delivery settings.
- `PORT`: API port, default `8787`.

Never commit `.env` or place `TURNSTILE_SECRET_KEY`, SMTP credentials or delivery secrets in `VITE_*` variables. Production requires SMTP and Turnstile configuration; otherwise the API returns a temporary-unavailable or security-check error.

Configure a real TLS reverse proxy/load balancer or hosting platform. The application redirect and HSTS are enabled when `NODE_ENV=production`.

## No admin dashboard

No admin dashboard or privileged API was implemented, so no account authentication or role-based authorization was added. All existing public API functionality is intentionally limited to the protected contact submission and public health status. Privileged admin features must use server-side authentication, secure sessions, CSRF protections and role authorization before implementation.

## Testing

Run:

```powershell
npm test
npm run build
npm audit
```

The security test suite verifies:

- oversized fields and control characters are rejected;
- script-like and malformed input is rejected;
- consent and honeypot requirements are enforced;
- malformed JSON is rejected;
- unauthorized origins receive HTTP 403;
- API responses do not echo submitted names/emails;
- six rapid submissions result in HTTP 429.

For production, additionally test:

1. `http://your-domain.example` redirects to HTTPS.
2. CSP/security headers appear in browser Network response headers.
3. an invalid or missing Turnstile token receives HTTP 400.
4. SMTP can deliver a test enquiry without logging PII.
5. six submissions from one client receive HTTP 429.
6. browser DevTools contains no API secret or SMTP credential.

## Status

The implemented validation, CORS, rate-limit, build and dependency tests pass in the current environment. Production safety remains dependent on the deployment-specific Turnstile, SMTP, HTTPS, proxy, origin, CSP and retention configuration listed above.
