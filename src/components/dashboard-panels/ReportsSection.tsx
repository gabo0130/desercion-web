"use client";

import { CirclePlus, FileDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../atoms";
import { fetchTeacherReports } from "@/apis/desercion-api";
import type { TeacherReportResponse } from "@/apis/interfaces/desercion-api";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";
import { downloadCsv } from "./utils/downloadCsv";

type TeacherReportRow = TeacherReportResponse;

function severityTone(severity: TeacherReportRow["severity"]) {
  return severity === "HIGH" ? "danger" : severity === "MEDIUM" ? "warning" : "success";
}

function statusTone(status: TeacherReportRow["status"]) {
  return status === "RESOLVED" ? "success" : status === "REVIEWED" ? "info" : "warning";
}

export function ReportsSection() {
  const [reports, setReports] = useState<TeacherReportRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadReports = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetchTeacherReports({ limit: 100, page: 1 });

        if (controller.signal.aborted) {
          return;
        }

        setReports(response.data);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "No fue posible cargar los reportes");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadReports();

    return () => controller.abort();
  }, []);

  const metrics = useMemo(() => {
    const open = reports.filter((row) => row.status === "REPORTED").length;
    const inReview = reports.filter((row) => row.status === "REVIEWED").length;
    const resolved = reports.filter((row) => row.status === "RESOLVED").length;

    return [
      { label: "Abiertos", value: open.toLocaleString("es-CO") },
      { label: "En revisión", value: inReview.toLocaleString("es-CO") },
      { label: "Cerrados", value: resolved.toLocaleString("es-CO") },
    ];
  }, [reports]);

  const reportColumns: Array<DataTableColumn<TeacherReportRow>> = [
    { id: "student_id", header: "Estudiante", cell: (row) => row.student_id },
    { id: "teacher_id", header: "Docente", cell: (row) => row.teacher_id },
    { id: "course_code", header: "Código curso", cell: (row) => row.course_code },
    { id: "course_name", header: "Curso", cell: (row) => row.course_name },
    { id: "report_date", header: "Fecha reporte", cell: (row) => new Intl.DateTimeFormat("es-CO", { dateStyle: "medium" }).format(new Date(row.report_date)) },
    {
      id: "severity",
      header: "Severidad",
      cell: (row) => <StatusPill label={row.severity} tone={severityTone(row.severity)} />,
    },
    {
      id: "status",
      header: "Estado",
      cell: (row) => <StatusPill label={row.status} tone={statusTone(row.status)} />,
    },
  ];

  const reportFilters: Array<DataTableFilter<TeacherReportRow>> = [
    {
      id: "status",
      label: "Estado",
      options: [
        { label: "Reportado", value: "REPORTED" },
        { label: "En revisión", value: "REVIEWED" },
        { label: "Resuelto", value: "RESOLVED" },
      ],
      predicate: (row, selectedValue) => row.status === selectedValue,
    },
    {
      id: "severity",
      label: "Severidad",
      options: [
        { label: "Alta", value: "HIGH" },
        { label: "Media", value: "MEDIUM" },
        { label: "Baja", value: "LOW" },
      ],
      predicate: (row, selectedValue) => row.severity === selectedValue,
    },
  ];

  const handleExport = () => {
    downloadCsv(
      "reportes-docentes.csv",
      ["Estudiante", "Docente", "Código curso", "Curso", "Fecha reporte", "Severidad", "Estado"],
      reports.map((row) => [
        row.student_id,
        row.teacher_id,
        row.course_code,
        row.course_name,
        row.report_date,
        row.severity,
        row.status,
      ]),
    );
  };

  const footer = isLoading ? (
    <span className={styles.cardText}>Cargando reportes desde /teacher-reports...</span>
  ) : error ? (
    <span className={styles.cardText}>{error}</span>
  ) : (
    <Button variant="primary" leftIcon={<FileDown size={16} />} onClick={handleExport}>
      Exportar reportes (CSV)
    </Button>
  );

  return (
    <DashboardSectionShell
      eyebrow="Analítica y evidencia"
      title="Reportes de docentes"
      description="Permite revisar reportes académicos reales registrados en el backend para priorizar seguimiento."
      metrics={metrics}
      actions={[{ icon: <CirclePlus size={16} />, label: "Nuevo reporte", variant: "primary" }]}
    >
      <DashboardDataTable
        title="Reportes docentes"
        description="Lista consolidada de reportes manuales y su estado de gestión."
        rows={reports}
        rowKey={(row) => row.id}
        columns={reportColumns}
        filters={reportFilters}
        defaultPageSize={10}
        pageSizeOptions={[10, 20]}
        searchPlaceholder="Buscar por estudiante, docente o curso..."
        searchPredicate={(row, value) => {
          const term = value.toLowerCase();
          return (
            row.student_id.toLowerCase().includes(term)
            || row.teacher_id.toLowerCase().includes(term)
            || row.course_code.toLowerCase().includes(term)
            || row.course_name.toLowerCase().includes(term)
            || row.reason.toLowerCase().includes(term)
          );
        }}
        footer={footer}
      />
    </DashboardSectionShell>
  );
}
