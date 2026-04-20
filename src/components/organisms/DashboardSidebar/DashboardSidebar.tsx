"use client";

import { JSX, useMemo, useState } from "react";
import Image from 'next/image'
import {
  IconCourses,
  IconCredentials,
  IconDashboard,
  IconUserDetail,
  IconUsers,
  SearchBar,
  SidebarDivider,
} from "../../atoms";
import { DashboardNavId, dashboardTokens } from "../../dashboard-tokens";
import {
  SidebarNavGroup,
  SidebarNavItem,
  SidebarUserProfile,
} from "../../molecules";

type DashboardSidebarProps = {
  activeItem: DashboardNavId;
  onNavigate: (item: DashboardNavId) => void;
};

type SidebarItem = {
  id: DashboardNavId;
  label: string;
  icon: (active: boolean) => JSX.Element;
  badge?: string;
};

/* Menu template data 
**- ToDo:
    - Integrar con datos reales segun perfil (API)
*/
const sidebarItems: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: (active) => <IconDashboard active={active} />,
  },
  {
    id: "users",
    label: "Gestion de usuarios",
    icon: (active) => <IconUsers active={active} />,
    badge: "24",
  },
  {
    id: "user-detail",
    label: "Detalle de usuario",
    icon: (active) => <IconUserDetail active={active} />,
  },
  {
    id: "courses",
    label: "Cursos y formacion",
    icon: (active) => <IconCourses active={active} />,
  },
  {
    id: "credentials",
    label: "Credenciales",
    icon: (active) => <IconCredentials active={active} />,
  },
];

export function DashboardSidebar({
  activeItem,
  onNavigate,
}: DashboardSidebarProps) {
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    if (!normalized) {
      return sidebarItems;
    }

    return sidebarItems.filter((item) =>
      item.label.toLowerCase().includes(normalized),
    );
  }, [search]);

  return (
    <aside
      style={{
        width: 249,
        minHeight: "100vh",
        background: dashboardTokens.colorPrimary,
        display: "flex",
        flexDirection: "column",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <Image
        src="/ufps.png"
        alt="Logo UFPS"
        width={200}
        height={60}
        style={{
          margin: "28px 15px 0",
          borderRadius: dashboardTokens.radiusMd,
          overflow: "hidden",
          height: 225,
          background:
            "radial-gradient(circle at 20% 20%, #ffe4e4 0%, #ffc6c6 35%, #f6f8fb 100%)",
          border: "1px solid rgba(0,0,0,0.2)",
          display: "flex",
          alignItems: "end",
          padding: 14,
          color: "#7d0000",
          fontWeight: 700,
          fontSize: 12,
          letterSpacing: "0.04em",
        }}
      />

      <div style={{ padding: "14px 15px 0" }}>
        <SearchBar
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar seccion..."
        />
      </div>

      <div style={{ height: 10 }} />
      <SidebarDivider />

      <div style={{ flex: 1, padding: "4px 0" }}>
        <SidebarNavGroup label="Principal">
          {filteredItems.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <SidebarNavItem
                key={item.id}
                icon={item.icon(isActive)}
                label={item.label}
                active={isActive}
                badge={item.badge}
                onClick={() => onNavigate(item.id)}
              />
            );
          })}
        </SidebarNavGroup>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.15)",
          paddingBottom: 20,
        }}
      >
        <SidebarUserProfile
          name="Dr. Judith del Pilar Rodríguez Tenjo"
          role="Director academico"
        />
      </div>
    </aside>
  );
}
