import { ReactNode } from "react";
import { DashboardNavId } from "../../dashboard-tokens";
import { DashboardSidebar } from "../../organisms";

type DashboardLayoutProps = {
  activeItem: DashboardNavId;
  onNavigate: (item: DashboardNavId) => void;
  children: ReactNode;
};

export function DashboardLayout({ activeItem, onNavigate, children }: DashboardLayoutProps) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <DashboardSidebar activeItem={activeItem} onNavigate={onNavigate} />
      <main
        style={{
          flex: 1,
          background: "#F4F6F9",
          padding: "32px 40px",
          overflowY: "auto",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {children}
      </main>
    </div>
  );
}
