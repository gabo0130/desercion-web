"use client";

import dynamic from "next/dynamic";
import { ComponentType, useMemo, useState } from "react";
import { DashboardNavId } from "../../components/dashboard-tokens";
import { DashboardLayout } from "../../components/templates";
import styles from "./page.module.css";

const SectionLoader = () => (
  <section className={styles.loadingCard}>
    <p className={styles.loadingEyebrow}>Cargando contenido</p>
    <div className={styles.loadingLine} />
    <div className={styles.loadingLineShort} />
  </section>
);

const sectionCatalog: Record<DashboardNavId, ComponentType> = {
  dashboard: dynamic(
    () => import("../../components/dashboard-panels/DashboardOverviewSection").then((module) => module.DashboardOverviewSection),
    { loading: SectionLoader, ssr: false },
  ),
  estudiantes: dynamic(
    () => import("../../components/dashboard-panels/StudentsSection").then((module) => module.StudentsSection),
    { loading: SectionLoader, ssr: false },
  ),
  "riesgo-desercion": dynamic(
    () => import("../../components/dashboard-panels/RiskOfDropoutSection").then((module) => module.RiskOfDropoutSection),
    { loading: SectionLoader, ssr: false },
  ),
  remisiones: dynamic(
    () => import("../../components/dashboard-panels/ReferralsSection").then((module) => module.ReferralsSection),
    { loading: SectionLoader, ssr: false },
  ),
  reportes: dynamic(
    () => import("../../components/dashboard-panels/ReportsSection").then((module) => module.ReportsSection),
    { loading: SectionLoader, ssr: false },
  ),
};

export default function DashboardPage() {
  const [activeItem, setActiveItem] = useState<DashboardNavId>("dashboard");

  const ActiveSection = useMemo(() => sectionCatalog[activeItem], [activeItem]);

  return (
    <DashboardLayout activeItem={activeItem} onNavigate={setActiveItem}>
      <div className={styles.page}>
        <ActiveSection key={activeItem} />
      </div>
    </DashboardLayout>
  );
}
