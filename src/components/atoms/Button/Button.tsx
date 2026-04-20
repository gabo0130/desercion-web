import { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & {
  variant?: ButtonVariant;
};

export function Button({ variant = "primary", ...props }: ButtonProps) {
  const isPrimary = variant === "primary";
  const variantClass = isPrimary ? styles.primary : styles.secondary;

  const className = [styles.button, variantClass, props.className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      className={className}
    />
  );
}
