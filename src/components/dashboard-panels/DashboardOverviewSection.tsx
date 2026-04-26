"use client";

import { RefreshCw } from "lucide-react";
import { DashboardDataTable, type DataTableColumn, RiskDistributionCard, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";

type ReferredStudent = {
  id: string;
  name: string;
  risk: "alto" | "medio" | "bajo";
  alertDate: string;
};

const referredStudents: ReferredStudent[] = [
  { id: "1", name: "Camila Gómez", risk: "alto", alertDate: "2026-04-11" },
  { id: "2", name: "Julián Pabón", risk: "medio", alertDate: "2026-04-10" },
  { id: "3", name: "Laura Quintero", risk: "alto", alertDate: "2026-04-09" },
  { id: "4", name: "David Arévalo", risk: "bajo", alertDate: "2026-04-08" },
];

const referredColumns: Array<DataTableColumn<ReferredStudent>> = [
  { id: "name", header: "Estudiante", cell: (row) => row.name },
  {
    id: "risk",
    header: "Riesgo",
    cell: (row) => (
      <StatusPill
        label={row.risk.toUpperCase()}
        tone={row.risk === "alto" ? "danger" : row.risk === "medio" ? "warning" : "success"}
      />
    ),
  },
  { id: "alertDate", header: "Fecha de alerta", cell: (row) => row.alertDate },
];

export function DashboardOverviewSection() {
  return (
    <DashboardSectionShell
      eyebrow="Vista general"
      title="Dashboard"
      description="Resumen operativo del seguimiento de deserción, con indicadores clave y accesos rápidos para actuar sobre los casos más recientes."
      metrics={[
        { label: "Total estudiantes", value: "1,284", detail: "Activos este periodo" },
        { label: "Riesgo alto", value: "36", detail: "13.7% del total" },
        { label: "Riesgo Medio", value: "12", detail: "26% del total"  },
        { label: "Estudiantes en atencion", value: "12" },
      ]}
      actions={[
        { icon: <RefreshCw size={16} />, label: "Cargar estudiantes", variant: "primary" },
      ]}
    >
      <div className={styles.sectionGrid}>
        <RiskDistributionCard
          title="Distribución de riesgo"
          subtitle="Estudiantes segmentados por nivel de alerta"
          items={[
            { label: "Riesgo alto", count: 36, tone: "danger" },
            { label: "Riesgo medio", count: 88, tone: "warning" },
            { label: "Riesgo bajo", count: 1160, tone: "success" },
          ]}
        />

        <DashboardDataTable
          title="Estudiantes remitidos"
          description="Seguimiento de alertas con remisión reciente"
          rows={referredStudents}
          rowKey={(row) => row.id}
          columns={referredColumns}
          defaultPageSize={5}
          pageSizeOptions={[5, 10]}
          searchPlaceholder="Buscar estudiante remitido..."
          searchPredicate={(row, value) => row.name.toLowerCase().includes(value)}
        />
      </div>
    </DashboardSectionShell>
  );
}