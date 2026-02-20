# Security Hardening Track - Phase 1

## Overview

This track addresses critical security vulnerabilities identified in the comprehensive security audit of the bluecup-sveltekit application. The remediation follows a risk-based approach, prioritizing HIGH severity issues first, followed by MEDIUM and LOW priority items.

## Security Audit Summary

**Overall Security Score:** 7.5/10

**Critical Findings:**
- Missing Content Security Policy (CSP) header
- Sentry configured to send PII to third-party
- Limited input validation schemas
- File upload security could be hardened
- Missing HSTS and other security headers
- CSRF protection needs verification

## Functional Requirements

### 1. Security Headers Enhancement (HIGH Priority)

#### 1.1 Content Security Policy (CSP)
- Implement `Content-Security-Policy-Report-Only` header initially
- Configure reporting endpoint to collect violation reports
- Monitor violations for 1 week before enforcing
- Allowed sources:
  - `default-src 'self'`
  - `script-src 'self'` (no inline scripts)
  - `style-src 'self' 'unsafe-inline'` (required for SvelteKit)
  - `img-src 'self' data: https:` (for user avatars and external images)
  - `connect-src 'self' https://*.convex.dev https://*.sentry.io` (for API and error tracking)
  - `font-src 'self'`
  - `frame-ancestors 'none'`

#### 1.2 Additional Security Headers
- Add `Strict-Transport-Security` with `max-age=31536000; includeSubDomains; preload`
- Add `Cross-Origin-Embedder-Policy: require-corp`
- Add `Cross-Origin-Opener-Policy: same-origin`
- Add `Cross-Origin-Resource-Policy: same-origin`

### 2. Sentry PII Protection (HIGH Priority)

#### 2.1 Selective Redaction
- Implement custom `beforeSend` hook to redact sensitive data
- Redact the following fields before sending to Sentry:
  - Request cookies
  - Authorization headers
  - User email addresses (hash or mask)
  - IP addresses
  - Any field containing "password", "token", "secret", or "key"
- Keep `sendDefaultPii: true` for development environment only
- Set `sendDefaultPii: false` for production environment

### 3. Input Validation with Zod (MEDIUM Priority)

#### 3.1 User Profile Updates
- Create `UpdateProfileSchema` with:
  - `name`: string, min 1 char, max 100 chars
  - `email`: valid email format
  - `image`: valid URL format (optional)

#### 3.2 Authentication Flows
- Create `PasswordChangeSchema` with:
  - `currentPassword`: string, min 8 chars
  - `newPassword`: string, min 8 chars, with complexity requirements (uppercase, lowercase, number, special char)
- Create `ResetPasswordSchema` with:
  - `token`: valid UUID format
  - `newPassword`: string, min 8 chars, with complexity requirements

#### 3.3 Organization Management
- Create `CreateOrganizationSchema` with:
  - `name`: string, min 3 chars, max 100 chars
  - `slug`: string, alphanumeric with hyphens, 3-50 chars
- Create `UpdateOrganizationSchema` with:
  - `name`: string, min 3 chars, max 100 chars (optional)
  - `slug`: string, alphanumeric with hyphens, 3-50 chars (optional)
- Create `InviteMemberSchema` with:
  - `email`: valid email format
  - `role`: enum ['member', 'admin', 'owner']

#### 3.4 Billing Operations
- Create `CheckoutSessionSchema` with:
  - `priceId`: string, valid Stripe price ID format
- Create `UpdateSubscriptionSchema` with:
  - `subscriptionId`: string, valid Stripe subscription ID format
  - `plan`: enum of allowed plan identifiers

#### 3.5 File Upload Validation
- Enhance `validateImageUpload` function with:
  - File size check (max 5MB)
  - MIME type validation (image/jpeg, image/png, image/webp only)
  - File extension validation (.jpg, .jpeg, .png, .webp)
  - Magic number validation to prevent MIME spoofing
  - Image dimension validation (max 4096x4096)

### 4. CSRF Protection Verification (MEDIUM Priority)

#### 4.1 Better Auth CSRF Configuration
- Verify Better Auth's built-in CSRF protection is enabled
- Confirm session cookies have `SameSite=strict` flag
- Add explicit CSRF token validation for non-auth form submissions if needed

### 5. Error Handling Improvements (LOW Priority)

#### 5.1 Generic Error Messages
- Replace detailed error messages with user-friendly generic messages
- Log full error details server-side for debugging
- Ensure no stack traces exposed to clients in production

### 6. Dependency Security Audit (LOW Priority)

#### 6.1 npm Audit
- Run `npm audit` and fix all HIGH and CRITICAL vulnerabilities
- Update outdated dependencies
- Enable Dependabot on GitHub for automated security updates

## Non-Functional Requirements

### Security
- All user inputs must be validated before processing
- No sensitive data in logs or error messages
- All security headers must pass securityheaders.com scan with grade A or higher

### Performance
- CSP validation must not add more than 50ms to response time
- Input validation must not add more than 100ms to API response time

### Compliance
- OWASP Top 10 compliance
- Security headers compliance with Mozilla Observatory recommendations

## Acceptance Criteria

### HIGH Priority (Must Have)
- [ ] CSP Report-Only header implemented and logging violations
- [ ] Sentry PII redaction implemented and tested
- [ ] HSTS header added with correct configuration
- [ ] All Cross-Origin headers configured

### MEDIUM Priority (Should Have)
- [ ] Zod schemas created for all 5 validation areas
- [ ] All form submissions use Zod validation before processing
- [ ] File upload validation includes magic number checks
- [ ] CSRF protection verified and documented
- [ ] Unit tests written for all validation schemas

### LOW Priority (Nice to Have)
- [ ] All error messages sanitized
- [ ] npm audit shows no HIGH or CRITICAL vulnerabilities
- [ ] Dependabot enabled on GitHub

## Out of Scope

- Database schema changes
- Third-party service migrations
- Major refactoring of authentication system
- Mobile-specific security enhancements (covered in separate track)
- Penetration testing (scheduled for separate security audit track)

## Testing Requirements

### Unit Tests
- Test each Zod schema with valid and invalid inputs
- Test Sentry redaction hook with various PII scenarios
- Test file upload validation with malicious files

### Integration Tests
- Test complete authentication flows with new validation
- Test organization creation and member invitation flows
- Test billing checkout process with validation

### Security Tests
- Run CSP Evaluator to verify policy effectiveness
- Test XSS attempts are blocked by CSP
- Verify security headers with securityheaders.com

## Success Metrics

1. Security score improves from 7.5/10 to 9.0/10 or higher
2. Zero HIGH or CRITICAL vulnerabilities in npm audit
3. All security headers present with correct values
4. 100% of user inputs validated with Zod schemas
5. No PII leaks in Sentry error reports
