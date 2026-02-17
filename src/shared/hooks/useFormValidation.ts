import { useState, useCallback } from 'react';

export interface ValidationRule<T> {
  validator: (value: T) => boolean;
  message: string;
}

export interface UseFormValidationOptions<T> {
  rules: Partial<Record<keyof T, ValidationRule<T[keyof T]>[]>>;
}

export function useFormValidation<T extends Record<string, unknown>>(
  options: UseFormValidationOptions<T>
) {
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const validate = useCallback(
    (values: T): boolean => {
      const newErrors: Partial<Record<keyof T, string>> = {};
      let isValid = true;

      Object.entries(options.rules).forEach(([key, rules]) => {
        const value = values[key as keyof T];
        for (const rule of rules) {
          if (!rule.validator(value)) {
            newErrors[key as keyof T] = rule.message;
            isValid = false;
            break;
          }
        }
      });

      setErrors(newErrors);
      return isValid;
    },
    [options.rules]
  );

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  const setError = useCallback((field: keyof T, message: string) => {
    setErrors((prev) => ({ ...prev, [field]: message }));
  }, []);

  return {
    errors,
    validate,
    clearErrors,
    setError,
  };
}
