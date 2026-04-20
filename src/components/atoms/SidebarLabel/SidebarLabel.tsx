import { ReactNode } from "react";

type SidebarLabelProps = {
  children: ReactNode;
  color?: string;
  size?: number;
  weight?: 400 | 500 | 600 | 700;
};

export function SidebarLabel({
  children,
  color = "#202C4B",
  size = 14,
  weight = 400,
}: SidebarLabelProps) {
  return (
    <span
      style={{
        fontSize: size,
        color,
        fontWeight: weight,
        lineHeight: 1.3,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {children}
    </span>
  );
}
