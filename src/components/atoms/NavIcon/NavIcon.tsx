import { ReactNode } from "react";
import { dashboardTokens } from "../../dashboard-tokens";

type NavIconProps = {
  children: ReactNode;
  active?: boolean;
};

export function NavIcon({ children, active = false }: NavIconProps) {
  return (
    <span
      style={{
        width: 24,
        height: 24,
        borderRadius: dashboardTokens.radiusSm,
        background: active ? dashboardTokens.colorBg : dashboardTokens.colorBgSubtle,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {children}
    </span>
  );
}
