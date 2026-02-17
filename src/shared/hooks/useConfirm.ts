import { useState, useCallback } from 'react';

export interface ConfirmOptions {
  title?: string;
  message: string;
  details?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmColor?: 'primary' | 'error' | 'warning';
}

export function useConfirm() {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const [onConfirmCallback, setOnConfirmCallback] = useState<(() => void | Promise<void>) | null>(null);
  const [loading, setLoading] = useState(false);

  const confirm = useCallback((opts: ConfirmOptions, onConfirm: () => void | Promise<void>) => {
    setOptions(opts);
    setOnConfirmCallback(() => onConfirm);
    setOpen(true);
  }, []);

  const handleConfirm = useCallback(async () => {
    if (!onConfirmCallback) return;
    setLoading(true);
    try {
      await onConfirmCallback();
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }, [onConfirmCallback]);

  const handleCancel = useCallback(() => {
    setOpen(false);
    setOptions(null);
    setOnConfirmCallback(null);
  }, []);

  return {
    open,
    options: options || { message: '' },
    loading,
    confirm,
    handleConfirm,
    handleCancel,
  };
}
