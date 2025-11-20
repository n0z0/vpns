export function isSensitiveField(key) {
  return /password|token|csrf|auth/i.test(key);
}

export function classifyCookie(name) {
  name = name.toLowerCase();
  if (/session|phpsessid|sid/.test(name)) return "session";
  if (/auth|token|jwt/.test(name)) return "auth";
  if (/ga|fb|track/.test(name)) return "tracking";
  return "other";
}