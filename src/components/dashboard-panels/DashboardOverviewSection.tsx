"use client";

import { RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { fetchDashboardMetrics, fetchReferrals } from "@/apis/desercion-api";
import type { DashboardMetricsResponse, ReferralResponse } from "@/apis/interfaces/desercion-api";
import { DashboardDataTable, type DataTableColumn, RiskDistributionCard, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";

type OverviewRow = ReferralResponse;

function statusTone(status: ReferralResponse["status"]) {
  return status === "CLOSED" ? "success" : status === "IN_PROCESS" ? "info" : status === "NO_SHOW" ? "neutral" : "warning";
}

export function DashboardOverviewSection() {
  const [metrics, setMetrics] = useState<DashboardMetricsResponse | null>(null);
  const [referrals, setReferrals] = useState<OverviewRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadOverview = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const [dashboardMetrics, referralsResponse] = await Promise.all([
          fetchDashboardMetrics(),
          fetchReferrals({ limit: 5, page: 1 }),
        ]);

        if (controller.signal.aborted) {
          return;
        }

        setMetrics(dashboardMetrics);
        setReferrals(referralsResponse.data);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "No fue posible cargar el dashboard");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadOverview();

    return () => controller.abort();
  }, []);

  const referralColumns: Array<DataTableColumn<OverviewRow>> = [
    { id: "student_id", header: "Estudiante", cell: (row) => row.student_id },
    { id: "referred_by", header: "Remitido por", cell: (row) => row.referred_by },
    { id: "referral_date", header: "Fecha de remisión", cell: (row) => new Intl.DateTimeFormat("es-CO", { dateStyle: "medium" }).format(new Date(row.referral_date)) },
    { id: "reason", header: "Motivo", cell: (row) => row.reason },
    {
      id: "status",
      header: "Estado",
      cell: (row) => <StatusPill label={row.status} tone={statusTone(row.status)} />,
    },
  ];

  const metricsCards = metrics
    ? [
        { label: "Total estudiantes", value: metrics.total_students.toLocaleString("es-CO"), detail: "Activos este periodo" },
        { label: "Riesgo alto", value: metrics.risk_distribution.high.toLocaleString("es-CO"), detail: "Alertas prioritarias" },
        { label: "Riesgo medio", value: metrics.risk_distribution.medium.toLocaleString("es-CO"), detail: "Seguimiento preventivo" },
        { label: "Estudiantes en atención", value: metrics.referrals_pending.toLocaleString("es-CO") },
      ]
    : [];

  const distributionItems = metrics
    ? [
        { label: "Riesgo alto", count: metrics.risk_distribution.high, tone: "danger" as const },
        { label: "Riesgo medio", count: metrics.risk_distribution.medium, tone: "warning" as const },
        { label: "Riesgo bajo", count: metrics.risk_distribution.low, tone: "success" as const },
      ]
    : [];

  const footer = isLoading ? (
    <span className={styles.cardText}>Cargando métricas desde /risk/dashboard y remisiones recientes...</span>
  ) : error ? (
    <span className={styles.cardText}>{error}</span>
  ) : (
    <span className={styles.cardText}>Datos reales cargados desde el backend.</span>
  );

  return (
    <DashboardSectionShell
      eyebrow="Vista general"
      title="Dashboard"
      description="Resumen operativo del seguimiento de deserción, alimentado por las métricas y remisiones reales del backend."
      metrics={metricsCards}
      actions={[
        { icon: <RefreshCw size={16} />, label: "Recargar datos", variant: "primary" },
      ]}
    >
      <div className={styles.sectionGrid}>
        <RiskDistributionCard
          title="Distribución de riesgo"
          subtitle="Datos consolidados desde /risk/dashboard"
          items={distributionItems}
        />

        <DashboardDataTable
          title="Remisiones recientes"
          description="Últimos casos remitidos por el sistema."
          rows={referrals}
          rowKey={(row) => row.id}
          columns={referralColumns}
          defaultPageSize={5}
          pageSizeOptions={[5, 10]}
          searchPlaceholder="Buscar por ID de estudiante o motivo..."
          searchPredicate={(row, value) => {
            const term = value.toLowerCase();
            return (
              row.student_id.toLowerCase().includes(term)
              || row.referred_by.toLowerCase().includes(term)
              || row.reason.toLowerCase().includes(term)
            );
          }}
          footer={footer}
        />
      </div>
    </DashboardSectionShell>
  );
}
