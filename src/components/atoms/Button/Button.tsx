import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({ variant = "primary", style, ...props }: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <button
      {...props}
      style={{
        border: "none",
        cursor: "pointer",
        padding: "10px 14px",
        borderRadius: 10,
        fontSize: 14,
        fontWeight: 600,
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: isPrimary ? "#3D5EE1" : "#E9EDF8",
        color: isPrimary ? "#FFFFFF" : "#202C4B",
        ...style,
      }}
    />
  );
}
