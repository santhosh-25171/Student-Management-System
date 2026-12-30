const DUPLICATE_FIELD_LABELS = {
  registerNumber: 'Register number',
  email: 'Email address',
};

export function notFound(req, res) {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err?.status === 400 && err?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON request body' });
  }

  if (err?.message === 'Not allowed by CORS') {
    return res.status(403).json({ message: 'Origin is not allowed by CORS policy' });
  }

  if (err?.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid student ID' });
  }

  if (err?.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({
      message: messages.join('. ') || 'Validation failed',
    });
  }

  if (err?.code === 11000) {
    const field = Object.keys(err.keyPattern ?? err.keyValue ?? {})[0];
    const label = DUPLICATE_FIELD_LABELS[field] ?? 'Record';
    const value = field ? err.keyValue?.[field] : undefined;
    const message = value
      ? `${label} ${value} already exists`
      : `${label} already exists`;
    return res.status(409).json({ message });
  }

  const statusCode =
    Number.isInteger(err?.statusCode) && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;

  if (statusCode >= 500) {
    console.error('Server error:', err.message);
    return res.status(500).json({ message: 'Internal server error' });
  }

  return res.status(statusCode).json({
    message: err.message || 'Request failed',
  });
}
