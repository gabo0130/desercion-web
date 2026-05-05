"use client";

import { CheckCircle2, Eye } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../atoms";
import { fetchReferrals } from "@/apis/desercion-api";
import type { ReferralResponse } from "@/apis/interfaces/desercion-api";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";

type ReferralRow = ReferralResponse;

function statusTone(status: ReferralRow["status"]) {
  return status === "CLOSED" ? "success" : status === "IN_PROCESS" ? "info" : status === "NO_SHOW" ? "neutral" : "warning";
}

export function ReferralsSection() {
  const [referrals, setReferrals] = useState<ReferralRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadReferrals = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetchReferrals({ limit: 100, page: 1 });

        if (controller.signal.aborted) {
          return;
        }

        setReferrals(response.data);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "No fue posible cargar las remisiones");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadReferrals();

    return () => controller.abort();
  }, []);

  const metrics = useMemo(() => {
    const pending = referrals.filter((row) => row.status === "PENDING").length;
    const inProcess = referrals.filter((row) => row.status === "IN_PROCESS").length;
    const closed = referrals.filter((row) => row.status === "CLOSED").length;
    const noShow = referrals.filter((row) => row.status === "NO_SHOW").length;

    return [
      { label: "Pendientes", value: pending.toLocaleString("es-CO") },
      { label: "En proceso", value: inProcess.toLocaleString("es-CO") },
      { label: "Cerradas", value: closed.toLocaleString("es-CO") },
      { label: "No show", value: noShow.toLocaleString("es-CO") },
    ];
  }, [referrals]);

  const referralColumns: Array<DataTableColumn<ReferralRow>> = [
    { id: "student_id", header: "Estudiante", cell: (row) => row.student_id },
    { id: "referred_by", header: "Remitido por", cell: (row) => row.referred_by },
    { id: "referral_date", header: "Fecha remisión", cell: (row) => new Intl.DateTimeFormat("es-CO", { dateStyle: "medium" }).format(new Date(row.referral_date)) },
    { id: "reason", header: "Motivo", cell: (row) => row.reason },
    {
      id: "status",
      header: "Estado",
      cell: (row) => <StatusPill label={row.status} tone={statusTone(row.status)} />,
    },
    {
      id: "actions",
      header: "Acciones",
      cell: () => (
        <div className={styles.smallActions}>
          <Button variant="secondary" leftIcon={<Eye size={14} />}>Ver detalle</Button>
          <Button variant="secondary" leftIcon={<CheckCircle2 size={14} />}>Cerrar</Button>
        </div>
      ),
    },
  ];

  const referralFilters: Array<DataTableFilter<ReferralRow>> = [
    {
      id: "status",
      label: "Estado",
      options: [
        { label: "Pendiente", value: "PENDING" },
        { label: "En proceso", value: "IN_PROCESS" },
        { label: "No show", value: "NO_SHOW" },
        { label: "Cerrado", value: "CLOSED" },
      ],
      predicate: (row, selectedValue) => row.status === selectedValue,
    },
  ];

  const footer = isLoading ? (
    <span className={styles.cardText}>Cargando remisiones desde /referrals...</span>
  ) : error ? (
    <span className={styles.cardText}>{error}</span>
  ) : (
    <span className={styles.cardText}>Datos reales sincronizados con el backend.</span>
  );

  return (
    <DashboardSectionShell
      eyebrow="Ruta de atención"
      title="Remisiones"
      description="Administra las solicitudes de apoyo y su avance con datos reales del backend, sin remisiones simuladas."
      metrics={metrics}
    >
      <DashboardDataTable
        title="Remisiones realizadas"
        description="Monitorea estado y acciones por cada caso remitido."
        rows={referrals}
        rowKey={(row) => row.id}
        columns={referralColumns}
        filters={referralFilters}
        defaultPageSize={10}
        pageSizeOptions={[10, 20]}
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
    </DashboardSectionShell>
  );
}
