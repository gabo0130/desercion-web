"use client";

import { JSX, useMemo, useState } from "react";
import Image from "next/image";
import {
  IconCourses,
  IconCredentials,
  IconDashboard,
  IconUserDetail,
  IconUsers,
  SearchBar,
  SidebarDivider,
} from "../../atoms";
import { DashboardNavId } from "../../dashboard-tokens";
import {
  SidebarNavGroup,
  SidebarNavItem,
  SidebarUserProfile,
} from "../../molecules";
import styles from "./DashboardSidebar.module.css";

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
    <aside className={styles.sidebar}>
      <Image
        src="/ufps.png"
        alt="Logo UFPS"
        width={200}
        height={60}
        className={styles.logo}
      />

      <div className={styles.searchWrap}>
        <SearchBar
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar seccion..."
        />
      </div>

      <div className={styles.spacer} />
      <SidebarDivider />

      <div className={styles.navWrap}>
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

      <div className={styles.profileWrap}>
        <SidebarUserProfile
          name="Dr. Judith del Pilar Rodríguez Tenjo"
          role="Director academico"
        />
      </div>
    </aside>
  );
}
