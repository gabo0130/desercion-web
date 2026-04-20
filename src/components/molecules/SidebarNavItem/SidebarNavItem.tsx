import { ReactNode } from "react";
import { ChevronRight, NavIcon, SidebarLabel } from "../../atoms";
import { dashboardTokens } from "../../dashboard-tokens";

type SidebarNavItemProps = {
  icon: ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
  onClick: () => void;
};

export function SidebarNavItem({
  icon,
  label,
  active = false,
  badge,
  onClick,
}: SidebarNavItemProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        width: "calc(100% - 4px)",
        margin: "3px 3px",
        padding: "9px 12px",
        borderRadius: dashboardTokens.radiusMd,
        background: active ? dashboardTokens.colorActiveBg : "radial-gradient(circle at 20% 20%, #ffe4e4 0%, #ffc6c6 35%, #f6f8fb 100%)",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      <NavIcon active={active}>{icon}</NavIcon>
      <SidebarLabel
        color={active ? dashboardTokens.colorActiveText : dashboardTokens.colorText}
        weight={active ? 600 : 400}
      >
        {label}
      </SidebarLabel>
      <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 6 }}>
        {badge ? (
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: dashboardTokens.colorAccent,
              background: "rgba(61,94,225,0.1)",
              padding: "1px 6px",
              borderRadius: 99,
            }}
          >
            {badge}
          </span>
        ) : null}
        <ChevronRight color={active ? dashboardTokens.colorActiveText : dashboardTokens.colorTextMuted} />
      </span>
    </button>
  );
}
