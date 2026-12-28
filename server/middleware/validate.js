/**
 * Middleware to validate required fields in req.body.
 * Usage: validateRequiredFields(["name", "email"])
 */
export function validateRequiredFields(fields = []) {
  return (req, res, next) => {
    const body = req.body || {};
    const missing = fields.filter((field) => {
      const val = body[field];
      return val === undefined || val === null || String(val).trim() === "";
    });

    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(", ")}`,
      });
    }

    return next();
  };
}

