import { ChangeEvent } from "react";
import { dashboardTokens } from "../../dashboard-tokens";

type SearchBarProps = {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

export function SearchBar({
  value,
  onChange,
  placeholder = "Buscar seccion...",
}: SearchBarProps) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: dashboardTokens.colorBg,
        borderRadius: dashboardTokens.radiusLg,
        padding: "10px 16px",
      }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <circle cx="6" cy="6" r="4.5" stroke={dashboardTokens.colorTextMuted} strokeWidth="1.2" />
        <path
          d="M9.5 9.5L12 12"
          stroke={dashboardTokens.colorTextMuted}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          border: "none",
          outline: "none",
          background: "transparent",
          fontSize: 14,
          color: dashboardTokens.colorText,
          width: "100%",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      />
    </label>
  );
}
