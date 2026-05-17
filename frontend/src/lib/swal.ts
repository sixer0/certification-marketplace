import Swal from 'sweetalert2';

/**
 * Trust Blue Theme Colors
 * Primary: #1A45C5
 * Hover: #1E40AF
 */
const TRUST_BLUE = '#1A45C5';

export const swalConfig = {
  confirmButtonColor: TRUST_BLUE,
  cancelButtonColor: '#6B7280', // gray-500
  customClass: {
    popup: 'rounded-xl',
    confirmButton: 'rounded-lg px-4 py-2',
    cancelButton: 'rounded-lg px-4 py-2',
  },
};

export const swal = {
  /**
   * Confirmation dialog for critical actions
   */
  confirm: async (options: {
    title: string;
    text?: string;
    confirmText?: string;
    cancelText?: string;
  }) => {
    const result = await Swal.fire({
      ...swalConfig,
      title: options.title,
      text: options.text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: options.confirmText || 'Confirm',
      cancelButtonText: options.cancelText || 'Cancel',
    });
    return result.isConfirmed;
  },

  /**
   * Success notification (Toast)
   */
  success: (title: string, text?: string) => {
    Swal.fire({
      ...swalConfig,
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: title,
      text: text,
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: false,
    });
  },

  /**
   * Error notification (Toast or Modal)
   */
  error: (title: string, text?: string, isToast = true) => {
    Swal.fire({
      ...swalConfig,
      toast: isToast,
      position: isToast ? 'top-end' : 'center',
      icon: 'error',
      title: title,
      text: text,
      timer: isToast ? 3000 : undefined,
      timerProgressBar: isToast,
      showConfirmButton: !isToast,
    });
  },

  /**
   * Warning notification
   */
  warning: (title: string, text?: string) => {
    Swal.fire({
      ...swalConfig,
      toast: true,
      position: 'top-end',
      icon: 'warning',
      title: title,
      text: text,
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: false,
    });
  },

  /**
   * Info notification
   */
  info: (title: string, text?: string) => {
    Swal.fire({
      ...swalConfig,
      toast: true,
      position: 'top-end',
      icon: 'info',
      title: title,
      text: text,
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: false,
    });
  },
};
