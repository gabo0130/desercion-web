"use client";

import { FileDown } from "lucide-react";
import { DashboardSectionShell } from "./DashboardSectionShell";
import { CirclePlus } from "lucide-react";
import { Button } from "../atoms";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { downloadCsv } from "./utils/downloadCsv";

type TeacherReportRow = {
  id: string;
  studentCode: string;
  studentName: string;
  teacherName: string;
  reportDate: string;
  reason: string;
  state: "abierto" | "en revisión" | "cerrado";
};

const reportRows: TeacherReportRow[] = [
  {
    id: "rep-1",
    studentCode: "20211011",
    studentName: "Julián Pabón",
    teacherName: "Martha Gelvez",
    reportDate: "2026-04-13",
    reason: "Inasistencia y bajo desempeño",
    state: "abierto",
  },
  {
    id: "rep-2",
    studentCode: "20221001",
    studentName: "Camila Gómez",
    teacherName: "Carlos Díaz",
    reportDate: "2026-04-11",
    reason: "Riesgo de pérdida en 2 asignaturas",
    state: "en revisión",
  },
  {
    id: "rep-3",
    studentCode: "20201088",
    studentName: "David Arévalo",
    teacherName: "Ingrid Pardo",
    reportDate: "2026-04-09",
    reason: "Dificultades socioeconómicas",
    state: "cerrado",
  },
];

const reportColumns: Array<DataTableColumn<TeacherReportRow>> = [
  { id: "studentCode", header: "Código estudiante", cell: (row) => row.studentCode },
  { id: "studentName", header: "Estudiante", cell: (row) => row.studentName },
  { id: "teacherName", header: "Docente", cell: (row) => row.teacherName },
  { id: "reportDate", header: "Fecha reporte", cell: (row) => row.reportDate },
  { id: "reason", header: "Motivo", cell: (row) => row.reason },
  {
    id: "state",
    header: "Estado",
    cell: (row) => (
      <StatusPill
        label={row.state.toUpperCase()}
        tone={row.state === "cerrado" ? "success" : row.state === "en revisión" ? "info" : "warning"}
      />
    ),
  },
  {
    id: "actions",
    header: "Acciones",
    cell: () => (
      <div className={styles.smallActions}>
        <Button variant="secondary">Ver detalle</Button>
        <Button variant="secondary">Remitir</Button>
        <Button variant="secondary">Cerrar reporte</Button>
      </div>
    ),
  },
];

const reportFilters: Array<DataTableFilter<TeacherReportRow>> = [
  {
    id: "state",
    label: "Estado",
    options: [
      { label: "Abierto", value: "abierto" },
      { label: "En revisión", value: "en revisión" },
      { label: "Cerrado", value: "cerrado" },
    ],
    predicate: (row, selectedValue) => row.state === selectedValue,
  },
];

export function ReportsSection() {
  const handleExport = () => {
    downloadCsv(
      "reportes-docentes.csv",
      [
        "Código estudiante",
        "Estudiante",
        "Docente",
        "Fecha reporte",
        "Motivo",
        "Estado",
      ],
      reportRows.map((row) => [
        row.studentCode,
        row.studentName,
        row.teacherName,
        row.reportDate,
        row.reason,
        row.state,
      ]),
    );
  };

  return (
    <DashboardSectionShell
      eyebrow="Analítica y evidencia"
      title="Reportes de docentes"
      description="Permite hacer un reporte manual hacia un estudiante en particular. Estos reportes pueden ser usados para identificar estudiantes que podrían necesitar apoyo adicional o para documentar incidentes específicos relacionados con el comportamiento o el rendimiento académico."
      actions={[
        { icon: <CirclePlus size={16} />, label: "Nuevo reporte", variant: "primary" },
      ]}
    >
      <DashboardDataTable
        title="Reportes docentes"
        description="Lista consolidada de reportes manuales y su estado de gestión."
        rows={reportRows}
        rowKey={(row) => row.id}
        columns={reportColumns}
        filters={reportFilters}
        defaultPageSize={5}
        pageSizeOptions={[5, 10]}
        searchPlaceholder="Buscar por estudiante, docente o motivo..."
        searchPredicate={(row, value) => {
          return (
            row.studentCode.toLowerCase().includes(value)
            || row.studentName.toLowerCase().includes(value)
            || row.teacherName.toLowerCase().includes(value)
            || row.reason.toLowerCase().includes(value)
          );
        }}
        footer={
          <Button variant="primary" leftIcon={<FileDown size={16} />} onClick={handleExport}>
            Exportar reportes (CSV)
          </Button>
        }
      />
    </DashboardSectionShell>
  );
}