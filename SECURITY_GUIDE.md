# Security Developer Guide

**For:** Developers working on bluecup-sveltekit  
**Last Updated:** February 18, 2026

---

## Quick Start

### Adding Input Validation

```typescript
// 1. Create schema in src/lib/validations/
import { z } from 'zod';

export const mySchema = z.object({
  field: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email')
});

// 2. Export from index.ts
export { mySchema } from './mySchema';

// 3. Use in component
import { mySchema } from '$lib/validations';

const result = mySchema.safeParse(data);
if (!result.success) {
  toast.error(result.error.issues[0].message);
  return;
}
```

### Adding Security Headers

```typescript
// src/hooks.server.ts
const securityHeaders: Handle = async ({ event, resolve }) => {
  const response = await resolve(event);
  
  // Add your header
  response.headers.set('Your-Header', 'value');
  
  return response;
};
```

### Error Handling Best Practices

```typescript
// ✅ GOOD: Sanitized error
import { getUserFriendlyError } from '$lib/utils/error';

try {
  await riskyOperation();
} catch (error) {
  logError(error, 'MyComponent');
  toast.error(getUserFriendlyError(error, 'MyComponent'));
}

// ❌ BAD: Exposing error details
try {
  await riskyOperation();
} catch (error) {
  toast.error(error.message); // May leak sensitive info!
}
```

---

## Validation Schemas

### Available Schemas

| Schema | Import | Use Case |
|--------|--------|----------|
| `passwordSchema` | `$lib/validations` | Password validation |
| `emailSchema` | `$lib/validations` | Email format |
| `slugSchema` | `$lib/validations` | URL slugs |
| `updateProfileSchema` | `$lib/validations` | Profile updates |
| `createOrganizationSchema` | `$lib/validations` | Create org |
| `inviteMemberSchema` | `$lib/validations` | Invite members |
| `checkoutSessionSchema` | `$lib/validations` | Stripe checkout |
| `validateImageUpload()` | `$lib/validations/file-upload` | File uploads |

### Creating Custom Schemas

```typescript
// src/lib/validations/myFeature.ts
import { z } from 'zod';

// Simple field validation
export const nameSchema = z.string()
  .min(3, 'Must be at least 3 characters')
  .max(50, 'Must be less than 50 characters');

// Object schema
export const myObjectSchema = z.object({
  name: nameSchema,
  email: z.string().email(),
  age: z.number().int().min(0).max(150)
});

// Type export
export type MyObjectInput = z.infer<typeof myObjectSchema>;
```

### Password Validation

```typescript
import { validatePassword, PasswordStrength } from '$lib/validations';

const result = validatePassword(password);

if (!result.valid) {
  toast.error(result.errors[0]);
  return;
}

// Check strength
if (result.strength < PasswordStrength.MEDIUM) {
  toast.error('Password too weak');
  return;
}
```

---

## File Upload Security

### Validation Function

```typescript
import { validateImageUpload } from '$lib/validations/file-upload';

const result = await validateImageUpload(file, {
  maxSizeKB: 5000,      // 5MB
  maxWidth: 4096,
  maxHeight: 4096,
  allowedTypes: [
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
});

if (!result.valid) {
  // Show first error
  toast.error(result.errors[0]);
  return;
}

// Use validated file
const validatedFile = result.file!;
```

### Security Checks Performed

1. ✅ MIME type whitelist
2. ✅ File extension validation
3. ✅ Magic number validation (anti-spoofing)
4. ✅ File size limit
5. ✅ Image dimension limit

---

## CSP (Content Security Policy)

### Current Policy

**Mode:** Report-Only (monitoring violations)  
**Location:** `src/lib/security/csp.ts`

```typescript
export const CSP_DIRECTIVES = {
  defaultSrc: ["'self'"],
  scriptSrc: ["'self'"],              // No inline scripts!
  styleSrc: ["'self'", "'unsafe-inline'"],
  imgSrc: ["'self'", 'data:', 'https:'],
  connectSrc: ["'self'", 'https://*.convex.dev', 'https://*.sentry.io'],
  // ...
};
```

### Adding Trusted Domains

```typescript
// 1. Add to CSP directives
connectSrc: [
  "'self'",
  'https://*.convex.dev',
  'https://*.sentry.io',
  'https://your-trusted-domain.com'  // Add here
]

// 2. Test in Report-Only mode first
// 3. Monitor violations at /api/csp-report
// 4. Switch to enforcement mode when confident
```

### CSP Violations

**View Reports:** Check Sentry dashboard or `/api/csp-report` logs

**Common Issues:**
- Inline scripts → Move to external file or use nonces
- External images → Add domain to `imgSrc`
- External API → Add domain to `connectSrc`

---

## Authentication

### Using Better Auth

```typescript
import { authClient } from '$lib/auth/api/auth-client';

// Sign in
await authClient.signIn.email(
  { email, password },
  {
    onSuccess: () => { /* ... */ },
    onError: (ctx) => {
      toast.error(getUserFriendlyError(ctx.error));
    }
  }
);

// Sign up
await authClient.signUp.email(
  { email, password, name },
  { /* callbacks */ }
);

// Update user
await authClient.updateUser({ name, email, image });
```

### Password Requirements

```typescript
// Minimum: MEDIUM strength
// - 8+ characters
// - Mixed case (uppercase + lowercase)
// - Numbers recommended
// - Special characters for VERY_STRONG

// Use validation
import { passwordChangeSchema } from '$lib/validations';

const result = passwordChangeSchema.safeParse({
  currentPassword,
  newPassword
});
```

### Authorization Checks

```typescript
// In Convex functions
import { authComponent } from './auth';

export const myFunction = query({
  args: { /* ... */ },
  async handler(ctx, args) {
    const user = await authComponent.getAuthUser(ctx);
    
    if (!user) {
      throw new ConvexError('Unauthorized');
    }
    
    // Check admin access
    const isAdmin = isPlatformAdmin(user);
    if (!isAdmin) {
      throw new ConvexError('Admin access required');
    }
    
    // ... proceed
  }
});
```

---

## Error Handling

### Import Utilities

```typescript
import { 
  getUserFriendlyError,
  logError,
  handleToastError 
} from '$lib/utils/error';
```

### Patterns

#### Pattern 1: Try-Catch with Toast

```typescript
try {
  await someOperation();
} catch (error) {
  handleToastError(error, 'MyComponent');
}
```

#### Pattern 2: Custom Error Messages

```typescript
try {
  await someOperation();
} catch (error) {
  logError(error, 'MyComponent');
  
  const userMessage = getUserFriendlyError(error, 'MyComponent');
  toast.error(userMessage);
}
```

#### Pattern 3: Validation Errors

```typescript
const result = mySchema.safeParse(data);

if (!result.success) {
  // Validation errors are safe to show
  toast.error(result.error.issues[0].message);
  return;
}
```

---

## Security Testing

### Run Security Tests

```bash
# All security tests
npm run test:unit -- --run src/lib/security/

# All validation tests
npm run test:unit -- --run src/lib/validations/

# Full test suite
npm test
```

### Manual Testing

#### XSS Testing

```javascript
// In browser console, try:
document.createElement('script').textContent = 'alert("XSS")';
document.body.appendChild(document.createElement('script'));

// Should be blocked by CSP
```

#### SQL Injection Testing

```
Try in form inputs:
- ' OR '1'='1
- '; DROP TABLE users; --
- 1; DELETE FROM organizations

Should all be rejected by Zod validation
```

#### File Upload Testing

```
Try uploading:
- .txt file renamed to .jpg → Should be rejected
- File > 5MB → Should be rejected
- Image > 4096x4096 → Should be rejected
```

---

## Dependency Updates

### Check for Updates

```bash
# Security audit
npm audit

# Check outdated packages
npm outdated

# Auto-fix (non-breaking)
npm audit fix

# Update all (review first!)
npm update
```

### Dependabot

**Config:** `.github/dependabot.yml`

- Updates checked **daily**
- PRs created automatically
- Grouped by type (patch/minor/major)

**Review Process:**
1. Check Dependabot PR
2. Review changelog
3. Run tests locally
4. Merge if passing

---

## Security Checklist for PRs

### Before Submitting PR

- [ ] No hardcoded secrets
- [ ] All user inputs validated
- [ ] Error messages sanitized
- [ ] No console.log with sensitive data
- [ ] Tests added/updated
- [ ] Security tests passing

### Code Review Security Questions

1. Is all user input validated?
2. Are error messages safe (no stack traces)?
3. Are secrets in environment variables?
4. Is authentication/authorization checked?
5. Are file uploads validated?

---

## Common Security Pitfalls

### ❌ DON'T: Hardcode Secrets

```typescript
// BAD
const apiKey = 'sk-1234567890';

// GOOD
const apiKey = process.env.API_KEY;
```

### ❌ DON'T: Show Raw Errors

```typescript
// BAD
catch (error) {
  toast.error(error.stack);
}

// GOOD
catch (error) {
  toast.error(getUserFriendlyError(error));
}
```

### ❌ DON'T: Skip Validation

```typescript
// BAD
await db.insert({ name: userInput });

// GOOD
const result = nameSchema.safeParse(userInput);
if (!result.success) {
  toast.error(result.error.issues[0].message);
  return;
}
await db.insert({ name: result.data.name });
```

### ❌ DON'T: Trust File Types

```typescript
// BAD
if (file.type === 'image/jpeg') {
  // Accept
}

// GOOD
const result = await validateImageUpload(file);
if (!result.valid) {
  // Reject with error
}
```

---

## Resources

- [Zod Documentation](https://zod.dev/)
- [Better Auth Security](https://www.better-auth.com/docs/security)
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/)
- [SvelteKit Security](https://kit.svelte.dev/docs/security)
- [CSP Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

---

## Getting Help

**Security Questions:** [security@yourcompany.com](mailto:security@yourcompany.com)  
**Report Vulnerability:** [security@yourcompany.com](mailto:security@yourcompany.com)

---

**Guide Version:** 1.0  
**Last Review:** February 18, 2026  
**Next Review:** March 18, 2026
