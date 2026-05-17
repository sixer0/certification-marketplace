import { swal } from '@/lib/swal';

/**
 * Modal utility for handling confirmation dialogs
 * This wraps the SweetAlert2 implementation to provide a consistent
 * interface for the Certification Marketplace.
 */
export const Modal = {
  /**
   * Trigger a confirmation dialog.
   * Returns true if confirmed, false otherwise.
   */
  async confirm(options: {
    title: string;
    text?: string;
    confirmText?: string;
    cancelText?: string;
  }): Promise<boolean> {
    return await swal.confirm(options);
  },

  /**
   * Trigger a simple alert modal.
   */
  alert(title: string, text?: string) {
    swal.info(title, text);
  },
};

export default Modal;
