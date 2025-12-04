/**
 * Alert Service - Global alerts using SweetAlert2
 * Centralized alert handling for consistent UX
 */

import Swal from "sweetalert2";
import type { AlertConfig } from "../../types";

export const showAlert = async (config: AlertConfig): Promise<boolean> => {
  const { title, message, type } = config;

  // Always show a modal that requires explicit user confirmation to close
  const result = await Swal.fire({
    title: title || "Notificação",
    text: message,
    icon: type as "success" | "error" | "warning" | "info",
    showConfirmButton: true,
    confirmButtonText: "OK",
    timer: undefined,
    timerProgressBar: false,
    toast: false,
    position: "center",
    allowOutsideClick: false,
    allowEscapeKey: false,
    // ensure swal is above MUI dialogs (MUI Dialog default z-index: 1300)
    customClass: { container: "swal-container" },
  });

  return result.isConfirmed;
};

export const showConfirm = async (
  title: string,
  message: string
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    text: message,
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Sim",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
  });

  return result.isConfirmed;
};

export const showError = async (title: string, message: string) => {
  return showAlert({ title, message, type: "error" });
};

export const showSuccess = async (title: string, message: string) => {
  return showAlert({ title, message, type: "success", duration: 2000 });
};

export const showWarning = async (title: string, message: string) => {
  return showAlert({ title, message, type: "warning" });
};

export const showInfo = async (title: string, message: string) => {
  return showAlert({ title, message, type: "info" });
};
