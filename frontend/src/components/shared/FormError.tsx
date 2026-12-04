export interface FormErrorProps {
  message?: string | null;
}

export const getErrorMessage = (error: unknown, fallback = 'Something went wrong. Please try again.'): string => {
  if (!error) return fallback;
  if (typeof error === 'string') return error;

  if (typeof error === 'object') {
    const candidate = error as {
      message?: string;
      data?: { message?: string; details?: unknown };
      error?: string;
    };

    if (candidate.data?.message) return candidate.data.message;
    if (candidate.message) return candidate.message;
    if (candidate.error) return candidate.error;
  }

  return fallback;
};

export const FormError = ({ message }: FormErrorProps) => {
  if (!message) return null;
  return (
    <div className="alert-error" role="alert">
      {message}
    </div>
  );
};

export default FormError;
