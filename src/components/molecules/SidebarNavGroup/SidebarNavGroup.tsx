import { ReactNode } from "react";

type SidebarNavGroupProps = {
  label?: string;
  children: ReactNode;
};

export function SidebarNavGroup({ label, children }: SidebarNavGroupProps) {
  return (
    <section style={{ marginBottom: 4 }}>
      {label ? (
        <p
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.45)",
            padding: "8px 16px 4px",
            margin: 0,
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          {label}
        </p>
      ) : null}
      <div style={{ padding: "0 4px" }}>{children}</div>
    </section>
  );
}
