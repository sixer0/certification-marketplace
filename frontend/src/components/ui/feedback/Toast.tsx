import { swal } from '@/lib/swal';

/**
 * Toast utility for non-blocking notifications.
 * Uses SweetAlert2 toast configuration for a professional look.
 */
export const Toast = {
  /**
   * Show a success toast
   */
  success: (title: string, text?: string) => {
    swal.success(title, text);
  },

  /**
   * Show an error toast
   */
  error: (title: string, text?: string) => {
    swal.error(title, text, true);
  },

  /**
   * Show a warning toast
   */
  warning: (title: string, text?: string) => {
    swal.warning(title, text);
  },

  /**
   * Show an info toast
   */
  info: (title: string, text?: string) => {
    swal.info(title, text);
  },
};

export default Toast;
