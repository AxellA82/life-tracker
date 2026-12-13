export type AuthFields = { name?: string; email: string; password: string };
export type FieldErrors = Partial<Record<keyof AuthFields, string>>;

export const MIN_PASSWORD_LENGTH = 8;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export function readAuthFields(formData: FormData): AuthFields {
  return {
    name: str(formData.get("name")).trim(),
    email: str(formData.get("email")).trim().toLowerCase(),
    password: str(formData.get("password")),
  };
}

export function validateLogin({ email, password }: AuthFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address.";
  if (!password) errors.password = "Enter your password.";
  return errors;
}

export function validateSignup(fields: AuthFields): FieldErrors {
  const errors: FieldErrors = {};
  if (!fields.name) errors.name = "Enter your name.";
  else if (fields.name.length > 100) errors.name = "Name is too long.";
  if (!EMAIL_RE.test(fields.email)) errors.email = "Enter a valid email address.";
  if (fields.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  } else if (fields.password.length > 128) {
    errors.password = "Password is too long.";
  }
  return errors;
}
