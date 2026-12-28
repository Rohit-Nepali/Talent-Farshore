export interface PasswordChange { current: string; next: string; repeat: string }

/** What to fix, by field. Empty when the change can be sent. */
export function passwordErrors({ current, next, repeat }: PasswordChange, { min, max }: { min: number; max: number }): Partial<PasswordChange> {
  const errors: Partial<PasswordChange> = {};
  if (!current) errors.current = "Enter your current password.";
  if (next.length < min || next.length > max) errors.next = `Use ${min} to ${max} characters.`;
  else if (next === current) errors.next = "Choose a password different from your current one.";
  if (!repeat) errors.repeat = "Enter the new password again.";
  else if (repeat !== next) errors.repeat = "This doesn’t match the new password.";
  return errors;
}
