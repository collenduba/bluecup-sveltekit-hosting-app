import { RateLimiter } from "@convex-dev/rate-limiter";
import { components } from "./_generated/api";

export const rateLimiter = new RateLimiter(components.rateLimiter, {
  checkEmail: { kind: "fixed window", rate: 10, period: 60000 },
  checkEmailGlobal: { kind: "fixed window", rate: 1000, period: 60000 },
});
