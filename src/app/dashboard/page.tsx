"use client";

import { useMemo, useState } from "react";
import { Button, MetricCard } from "../../components/atoms";
import { DashboardNavId } from "../../components/dashboard-tokens";
import { DashboardLayout } from "../../components/templates";
import styles from "./page.module.css";

const pageCatalog: Record<
  DashboardNavId,
  {
    title: string;
    description: string;
  }
> = {
  dashboard: {
    title: "Dashboard",
    description: "Resumen general de metricas y actividad reciente del sistema.",
  },
  users: {
    title: "Gestion de usuarios",
    description: "Administra cuentas, roles y permisos para toda la plataforma.",
  },
  "user-detail": {
    title: "Detalle de usuario",
    description: "Consulta historial, perfil y estado academico de cada usuario.",
  },
  courses: {
    title: "Cursos y formacion",
    description: "Monitorea catalogo de cursos, progreso y adopcion por cohorte.",
  },
  credentials: {
    title: "Credenciales",
    description: "Gestiona emision y validacion de credenciales digitales.",
  },
};

const defaultMetrics = [
  { label: "Usuarios activos", value: "248" },
  { label: "Cursos publicados", value: "34" },
  { label: "Credenciales emitidas", value: "1,203" },
  { label: "Sesiones hoy", value: "89" },
];

export default function DashboardPage() {
  const [activeItem, setActiveItem] = useState<DashboardNavId>("dashboard");

  const page = useMemo(() => pageCatalog[activeItem], [activeItem]);

  return (
    <DashboardLayout activeItem={activeItem} onNavigate={setActiveItem}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          {page.title}
        </h1>
        <p className={styles.description}>
          {page.description}
        </p>
      </header>

      <section className={styles.metrics}>
        {defaultMetrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </section>

      <section className={styles.actions}>
        <Button variant="primary">Crear usuario</Button>
        <Button variant="secondary">Asignar rol</Button>
        <Button variant="secondary">Exportar reporte</Button>
      </section>
    </DashboardLayout>
  );
}
