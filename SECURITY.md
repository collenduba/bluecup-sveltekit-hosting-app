# Security Documentation

**Project:** bluecup-sveltekit  
**Last Updated:** February 18, 2026  
**Security Score:** 9.0/10

---

## Table of Contents

1. [Security Architecture](#security-architecture)
2. [Security Headers](#security-headers)
3. [Input Validation](#input-validation)
4. [Authentication & Authorization](#authentication--authorization)
5. [File Upload Security](#file-upload-security)
6. [Dependency Management](#dependency-management)
7. [Error Handling](#error-handling)
8. [Incident Response](#incident-response)
9. [Security Checklist](#security-checklist)

---

## Security Architecture

### Overview

The application implements a **defense-in-depth** security strategy with multiple layers of protection:

```
┌─────────────────────────────────────────────────┐
│              Browser Security                   │
│  - CSP (Content Security Policy)                │
│  - Security Headers                             │
│  - Input Validation (Client)                    │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│           Network Security                      │
│  - HTTPS (HSTS enforced)                        │
│  - CORS Configuration                           │
│  - Rate Limiting                                │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│           Application Security                  │
│  - Authentication (Better Auth)                 │
│  - Authorization (RBAC)                         │
│  - Input Validation (Zod)                       │
│  - Error Sanitization                           │
└─────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────┐
│              Data Security                      │
│  - Convex (Database)                            │
│  - PII Redaction (Sentry)                       │
│  - File Upload Validation                       │
└─────────────────────────────────────────────────┘
```

### Security Layers

1. **Browser Layer** - CSP, security headers, client-side validation
2. **Network Layer** - HTTPS, CORS, rate limiting
3. **Application Layer** - Auth, authorization, input validation
4. **Data Layer** - Database security, PII protection

---

## Security Headers

### Implemented Headers

All security headers are configured in `src/hooks.server.ts`:

| Header | Value | Purpose |
|--------|-------|---------|
| **Content-Security-Policy-Report-Only** | `default-src 'self'; script-src 'self'; ...` | Prevents XSS by controlling resource loading |
| **Strict-Transport-Security** | `max-age=31536000; includeSubDomains; preload` | Forces HTTPS connections |
| **X-Frame-Options** | `DENY` | Prevents clickjacking attacks |
| **X-Content-Type-Options** | `nosniff` | Prevents MIME type sniffing |
| **Referrer-Policy** | `strict-origin-when-cross-origin` | Controls referrer information |
| **Permissions-Policy** | `geolocation=(), camera=(), microphone=()` | Restricts browser features |
| **Cross-Origin-Embedder-Policy** | `require-corp` | Prevents Spectre attacks |
| **Cross-Origin-Opener-Policy** | `same-origin` | Isolates browsing context |
| **Cross-Origin-Resource-Policy** | `same-origin` | Restricts cross-origin resource loading |

### CSP Directives

```typescript
// src/lib/security/csp.ts
export const CSP_DIRECTIVES = {
  defaultSrc: ["'self'"],
  scriptSrc: ["'self'"],              // No inline/eval scripts
  styleSrc: ["'self'", "'unsafe-inline'"], // Required for SvelteKit
  imgSrc: ["'self'", 'data:', 'https:'],
  connectSrc: ["'self'", 'https://*.convex.dev', 'https://*.sentry.io'],
  fontSrc: ["'self'"],
  frameAncestors: ["'none'"],
  // ... more directives
};
```

### CSP Violation Reporting

**Endpoint:** `/api/csp-report`

Violations are logged and sent to Sentry for monitoring.

**Example Report:**
```json
{
  "csp-report": {
    "blocked-uri": "https://evil.com/script.js",
    "effective-directive": "script-src",
    "source-file": "https://example.com/page"
  }
}
```

---

## Input Validation

### Zod Validation Library

All user inputs are validated using Zod schemas located in `src/lib/validations/`.

### Available Schemas

| Schema | Location | Purpose |
|--------|----------|---------|
| `passwordSchema` | `password.ts` | Password strength validation |
| `emailSchema` | `email.ts` | Email format validation |
| `slugSchema` | `slug.ts` | Organization slug validation |
| `updateProfileSchema` | `profile.ts` | User profile updates |
| `createOrganizationSchema` | `organization.ts` | Organization creation |
| `inviteMemberSchema` | `organization.ts` | Member invitations |
| `checkoutSessionSchema` | `billing.ts` | Stripe checkout |
| `updateSubscriptionSchema` | `billing.ts` | Subscription updates |

### Example Usage

```typescript
import { updateProfileSchema } from '$lib/validations';

// In component
const validationResult = updateProfileSchema.safeParse({ name, email });

if (!validationResult.success) {
  const errorMessage = validationResult.error.issues[0]?.message;
  toast.error(errorMessage);
  return;
}

// Proceed with valid data
await authClient.updateUser({ name, email });
```

### Password Requirements

| Strength | Requirements |
|----------|--------------|
| **WEAK** | < 8 characters |
| **MEDIUM** | 8+ chars, mixed case |
| **STRONG** | 8+ chars, mixed case, numbers |
| **VERY_STRONG** | 8+ chars, mixed case, numbers, special chars |

**Minimum Required:** MEDIUM

---

## Authentication & Authorization

### Authentication Provider

**Better Auth** via `@convex-dev/better-auth`

### Supported Methods

- ✅ Email/Password
- ✅ Magic Link
- ✅ Social OAuth (GitHub, Google, etc.)
- ✅ Device Authorization
- ✅ Two-Factor Authentication (2FA)

### Session Security

| Setting | Value | Purpose |
|---------|-------|---------|
| `httpOnly` | `true` | Prevents XSS cookie access |
| `Secure` | `true` (production) | HTTPS-only transmission |
| `SameSite` | `strict` | Prevents CSRF attacks |

### Authorization (RBAC)

**Platform Admin Roles:**
- **Super Admin** - Full platform access (via `ADMIN_EMAILS` env var)
- **Admin** - Granular permissions (users, orgs, billing, monitoring)

**Organization Roles:**
- **Owner** - Full org access
- **Admin** - Manage members and settings
- **Member** - Standard access

### CSRF Protection

Better Auth provides built-in CSRF protection:
- Session cookies with `SameSite=strict`
- Origin/Referer header validation
- Token-based validation for sensitive operations

**Audit Report:** See `CSRF_PROTECTION_AUDIT.md`

---

## File Upload Security

### Validation Layers

1. **MIME Type Whitelist** - Only allowed image types
2. **File Extension Validation** - Must match MIME type
3. **Magic Number Validation** - Prevents MIME spoofing
4. **File Size Limits** - Default 5MB
5. **Dimension Limits** - Default 4096x4096

### Allowed Image Types

| Extension | MIME Type | Magic Number |
|-----------|-----------|--------------|
| `.jpg`, `.jpeg` | `image/jpeg` | `FFD8FF` |
| `.png` | `image/png` | `89504E47` |
| `.webp` | `image/webp` | `52494646` (RIFF) |
| `.gif` | `image/gif` | `47494638` |

### Usage Example

```typescript
import { validateImageUpload } from '$lib/validations/file-upload';

const result = await validateImageUpload(file, {
  maxSizeKB: 5000,
  maxWidth: 4096,
  maxHeight: 4096,
  allowedTypes: ['image/jpeg', 'image/png', 'image/webp']
});

if (!result.valid) {
  toast.error(result.errors[0]);
  return;
}

// Proceed with valid file
```

---

## Dependency Management

### Automated Updates

**Dependabot** is configured in `.github/dependabot.yml`:

- **Frequency:** Daily security updates
- **Grouping:** Patch/minor updates grouped together
- **Labels:** `dependencies`, `automated`
- **Reviewers:** `maintainers`

### Audit Process

1. **Daily:** Dependabot checks for updates
2. **Weekly:** Review and merge Dependabot PRs
3. **Monthly:** Run `npm audit` manually
4. **Quarterly:** Review dependency tree

### Current Status

```
npm audit Results (Feb 18, 2026):
- Critical: 0 ✅
- High: 0 ✅
- Moderate: 12 (transitive, mitigated)
- Low: 11 (informational)
```

**Risk Assessment:** ACCEPTABLE - No immediate action required

**Full Report:** See `NPM_AUDIT_RESULTS.md`

---

## Error Handling

### Error Sanitization

All errors are sanitized before displaying to users:

```typescript
import { getUserFriendlyError } from '$lib/utils/error';

try {
  // ... operation
} catch (error) {
  // Log full error server-side
  logError(error, 'OperationContext');
  
  // Show sanitized error to user
  const userMessage = getUserFriendlyError(error, 'OperationContext');
  toast.error(userMessage);
}
```

### Sensitive Patterns

The following patterns trigger sanitization:
- `password`, `token`, `secret`, `api_key`
- `authorization`, `credential`
- `database`, `sql`, `query`
- `stack`, `trace`, `internal`

### Generic Error Messages

| Error Type | User Message |
|------------|--------------|
| Database/SQL | "Server error. Please try again later." |
| Authentication | "Authentication failed. Please sign in again." |
| Network | "Connection error. Please check your internet." |
| Timeout | "Request timed out. Please try again." |
| Default | "An error occurred. Please try again." |

---

## Incident Response

### Security Incident Classification

| Severity | Description | Response Time |
|----------|-------------|---------------|
| **Critical** | Active breach, data leak | Immediate (< 1 hour) |
| **High** | Vulnerability with exploit | < 24 hours |
| **Medium** | Security weakness | < 1 week |
| **Low** | Minor security issue | Next sprint |

### Response Procedures

#### 1. Critical Security Breach

```
1. ROTATE ALL SECRETS IMMEDIATELY
   - API keys
   - Database credentials
   - Auth tokens

2. REVIEW ACCESS LOGS
   - Check Convex logs
   - Review Sentry reports
   - Check authentication logs

3. PATCH VULNERABILITY
   - Deploy emergency fix
   - Test in production

4. NOTIFY AFFECTED USERS
   - If PII exposed
   - If credentials compromised

5. DOCUMENT INCIDENT
   - Create incident report
   - Update procedures
```

#### 2. Vulnerability Discovery

```
1. ASSESS SEVERITY
   - Check npm audit
   - Review CVE details
   - Test exploitability

2. APPLY FIX
   - Run `npm audit fix`
   - Test thoroughly
   - Deploy immediately

3. VERIFY FIX
   - Run security tests
   - Monitor for issues
```

### Contact Information

**Security Team:** [security@yourcompany.com](mailto:security@yourcompany.com)  
**Emergency:** [emergency@yourcompany.com](mailto:emergency@yourcompany.com)

---

## Security Checklist

### Pre-Deployment Checklist

- [ ] All tests passing (`npm test`)
- [ ] No HIGH/CRITICAL vulnerabilities (`npm audit`)
- [ ] Security headers configured
- [ ] CSP Report-Only active
- [ ] Input validation on all forms
- [ ] File upload validation active
- [ ] Rate limiting configured
- [ ] Error messages sanitized
- [ ] Sentry PII redaction active
- [ ] Environment variables configured
- [ ] Secrets rotated for production

### Post-Deployment Checklist

- [ ] Verify security headers (curl -I)
- [ ] Monitor CSP violations
- [ ] Check Sentry for errors
- [ ] Review authentication flows
- [ ] Test file upload validation
- [ ] Verify rate limiting active

### Monthly Security Review

- [ ] Run `npm audit`
- [ ] Review Dependabot PRs
- [ ] Check Sentry error reports
- [ ] Review CSP violation logs
- [ ] Update security documentation
- [ ] Test critical security flows

---

## Testing

### Automated Security Tests

**Location:** `src/lib/security/`, `src/lib/validations/`

```bash
# Run all security tests
npm run test:unit -- --run src/lib/security/
npm run test:unit -- --run src/lib/validations/
```

**Coverage:** 174 tests (100% passing)

### Manual Security Testing

**Checklist:**
- [ ] Attempt XSS via form inputs
- [ ] Attempt SQL injection
- [ ] Test file upload with malicious files
- [ ] Test rate limiting
- [ ] Verify security headers
- [ ] Test authentication flows

**Documentation:** See `SECURITY_TEST_RESULTS.md`

---

## References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [SvelteKit Security](https://kit.svelte.dev/docs/security)
- [Better Auth Security](https://www.better-auth.com/docs/security)
- [Convex Security](https://docs.convex.dev/security)
- [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [Security Headers](https://securityheaders.com/)

---

**Document Version:** 1.0  
**Last Review:** February 18, 2026  
**Next Review:** March 18, 2026
