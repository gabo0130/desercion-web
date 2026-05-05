"use client";

import { FileDown, UserRoundSearch } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../atoms";
import { fetchRiskStudents } from "@/apis/desercion-api";
import type { StudentRiskResponse } from "@/apis/interfaces/desercion-api";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";
import { downloadCsv } from "./utils/downloadCsv";

type RiskStudentRow = StudentRiskResponse;

function riskTone(level: RiskStudentRow["risk_level"]) {
  return level === "HIGH" ? "danger" : level === "MEDIUM" ? "warning" : "success";
}

function trendTone(trend?: RiskStudentRow["risk_trend"]) {
  if (trend === "WORSENING") {
    return "danger";
  }
  if (trend === "IMPROVING") {
    return "success";
  }
  return "neutral";
}

export function RiskOfDropoutSection() {
  const [riskRows, setRiskRows] = useState<RiskStudentRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadRiskStudents = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetchRiskStudents({ limit: 100, page: 1 });

        if (controller.signal.aborted) {
          return;
        }

        setRiskRows(response.data);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "No fue posible cargar el riesgo");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadRiskStudents();

    return () => controller.abort();
  }, []);

  const cohorts = useMemo(
    () => Array.from(new Set(riskRows.map((row) => row.cohort))).sort(),
    [riskRows],
  );

  const riskColumns: Array<DataTableColumn<RiskStudentRow>> = [
    { id: "student_id_internal", header: "Código", cell: (row) => row.student_id_internal },
    { id: "name", header: "Estudiante", cell: (row) => `${row.first_name} ${row.last_name}` },
    { id: "program", header: "Programa", cell: (row) => row.program },
    { id: "cohort", header: "Cohorte", cell: (row) => row.cohort },
    { id: "risk_score", header: "Score", cell: (row) => row.risk_score.toFixed(2) },
    {
      id: "risk_level",
      header: "Riesgo",
      cell: (row) => <StatusPill label={row.risk_level} tone={riskTone(row.risk_level)} />,
    },
    {
      id: "risk_trend",
      header: "Tendencia",
      cell: (row) => <StatusPill label={row.risk_trend ?? "STABLE"} tone={trendTone(row.risk_trend)} />,
    },
    {
      id: "last_risk_calculated",
      header: "Último cálculo",
      cell: (row) => row.last_risk_calculated ? new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short" }).format(new Date(row.last_risk_calculated)) : "Pendiente",
    },
    {
      id: "actions",
      header: "Acciones",
      cell: () => (
        <div className={styles.smallActions}>
          <Button variant="secondary" leftIcon={<UserRoundSearch size={14} />}>Ver perfil</Button>
        </div>
      ),
    },
  ];

  const riskFilters: Array<DataTableFilter<RiskStudentRow>> = [
    {
      id: "risk_level",
      label: "Riesgo",
      options: [
        { label: "Alto", value: "HIGH" },
        { label: "Medio", value: "MEDIUM" },
        { label: "Bajo", value: "LOW" },
      ],
      predicate: (row, selectedValue) => row.risk_level === selectedValue,
    },
    {
      id: "cohort",
      label: "Cohorte",
      options: cohorts.map((cohort) => ({ label: cohort, value: cohort })),
      predicate: (row, selectedValue) => row.cohort === selectedValue,
    },
  ];

  const metrics = useMemo(() => {
    const high = riskRows.filter((row) => row.risk_level === "HIGH").length;
    const medium = riskRows.filter((row) => row.risk_level === "MEDIUM").length;
    const low = riskRows.filter((row) => row.risk_level === "LOW").length;

    return [
      { label: "Riesgo alto", value: high.toLocaleString("es-CO") },
      { label: "Riesgo medio", value: medium.toLocaleString("es-CO") },
      { label: "Bajo riesgo", value: low.toLocaleString("es-CO") },
    ];
  }, [riskRows]);

  const handleExportRiskReport = () => {
    downloadCsv(
      "estudiantes-riesgo-desercion.csv",
      ["Codigo", "Estudiante", "Programa", "Cohorte", "Score", "Riesgo", "Tendencia"],
      riskRows.map((row) => [
        row.student_id_internal,
        `${row.first_name} ${row.last_name}`,
        row.program,
        row.cohort,
        row.risk_score.toFixed(2),
        row.risk_level,
        row.risk_trend ?? "STABLE",
      ]),
    );
  };

  const footer = isLoading ? (
    <span className={styles.cardText}>Cargando estudiantes en riesgo desde /risk...</span>
  ) : error ? (
    <span className={styles.cardText}>{error}</span>
  ) : (
    <Button variant="primary" leftIcon={<FileDown size={16} />} onClick={handleExportRiskReport}>
      Generar reporte (CSV)
    </Button>
  );

  return (
    <DashboardSectionShell
      eyebrow="Detección temprana"
      title="Riesgo de deserción"
      description="Agrupa las señales de alerta para priorizar a los estudiantes con mayor probabilidad de abandono, usando los datos del endpoint /risk."
      metrics={metrics}
    >
      <DashboardDataTable
        title="Estudiantes en riesgo"
        description="Consulta y gestiona los casos para remisión o intervención temprana."
        rows={riskRows}
        rowKey={(row) => row.id}
        columns={riskColumns}
        filters={riskFilters}
        defaultPageSize={10}
        pageSizeOptions={[10, 20]}
        searchPlaceholder="Buscar por código o estudiante..."
        searchPredicate={(row, value) => {
          const term = value.toLowerCase();
          return (
            row.student_id_internal.toLowerCase().includes(term)
            || `${row.first_name} ${row.last_name}`.toLowerCase().includes(term)
            || row.program.toLowerCase().includes(term)
            || row.cohort.toLowerCase().includes(term)
          );
        }}
        footer={footer}
      />
    </DashboardSectionShell>
  );
}
