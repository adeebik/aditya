"use client";

import React, { useEffect } from "react";
import { CheckCircle, AlertCircle, X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "info";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast-notice">
      {type === "success" ? (
        <CheckCircle size={20} color="#10B981" />
      ) : (
        <AlertCircle size={20} color="#2563EB" />
      )}
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "transparent",
          border: "none",
          color: "#fff",
          marginLeft: "8px",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          opacity: 0.8,
        }}
        aria-label="Close"
      >
        <X size={16} />
      </button>
    </div>
  );
}
