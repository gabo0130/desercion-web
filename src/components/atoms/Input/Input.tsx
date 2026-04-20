import { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helperText?: string;
  error?: string;
};

export function Input({ label, helperText, error, id, style, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  const message = error ?? helperText;

  return (
    <label
      htmlFor={inputId}
      style={{
        display: "grid",
        gap: 8,
        width: "100%",
        color: "#202C4B",
        fontSize: 13,
        fontWeight: 600,
      }}
    >
      <span>{label}</span>
      <input
        id={inputId}
        {...props}
        style={{
          width: "100%",
          borderRadius: 14,
          border: `1px solid ${error ? "#D14343" : "#D9E0F2"}`,
          background: "#FFFFFF",
          color: "#202C4B",
          padding: "14px 16px",
          fontSize: 14,
          outline: "none",
          boxShadow: "0 1px 0 rgba(16,24,40,0.02)",
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          ...style,
        }}
      />
      {message ? (
        <span style={{ fontSize: 12, fontWeight: 500, color: error ? "#D14343" : "#667085" }}>{message}</span>
      ) : null}
    </label>
  );
}