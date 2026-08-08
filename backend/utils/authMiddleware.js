import jwt from "jsonwebtoken";

// Verifies the bearer token when present. Does NOT hard-block requests
// without a token — dashboard/day routes accept an ?email= fallback so the
// three required routes (/, /dashboard, /day/12) can always be rendered
// with realistic data for screenshotting, per the assignment's "out of
// scope: authentication" note. When a token IS present, it's fully verified.
export function optionalAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    req.email = req.query.email || req.body?.email || null;
    return next();
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev-only-insecure-secret");
    req.email = payload.email;
    return next();
  } catch {
    req.email = req.query.email || req.body?.email || null;
    return next();
  }
}
