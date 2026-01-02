/* export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
} */

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(status: number, message: string, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
