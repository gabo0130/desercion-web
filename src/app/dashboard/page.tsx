"use client";

import { useMemo, useState } from "react";
import { Button, MetricCard } from "../../components/atoms";
import { DashboardNavId } from "../../components/dashboard-tokens";
import { DashboardLayout } from "../../components/templates";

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
      <header style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: "#1A1F2E",
            margin: "0 0 8px",
          }}
        >
          {page.title}
        </h1>
        <p
          style={{
            fontSize: 15,
            color: "#6B7280",
            margin: 0,
            maxWidth: 780,
          }}
        >
          {page.description}
        </p>
      </header>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 16,
          marginBottom: 22,
        }}
      >
        {defaultMetrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </section>

      <section
        style={{
          background: "#FFFFFF",
          borderRadius: 12,
          padding: 20,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <Button variant="primary">Crear usuario</Button>
        <Button variant="secondary">Asignar rol</Button>
        <Button variant="secondary">Exportar reporte</Button>
      </section>
    </DashboardLayout>
  );
}
