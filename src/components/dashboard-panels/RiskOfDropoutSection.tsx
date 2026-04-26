"use client";

import { FileDown, Send, UserRoundSearch } from "lucide-react";
import { Button } from "../atoms";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { downloadCsv } from "./utils/downloadCsv";
import { DashboardSectionShell } from "./DashboardSectionShell";

type RiskBand = "alto" | "medio" | "bajo";
type ReferralState = "remitir" | "remitido" | "no remitido";

type RiskStudentRow = {
  code: string;
  name: string;
  entryYear: number;
  riskIndex: number;
  risk: RiskBand;
  referralState: ReferralState;
};

const riskRows: RiskStudentRow[] = [
  { code: "20211011", name: "Julián Pabón", entryYear: 2021, riskIndex: 87, risk: "alto", referralState: "remitir" },
  { code: "20221045", name: "María Solano", entryYear: 2022, riskIndex: 82, risk: "alto", referralState: "remitido" },
  { code: "20201088", name: "David Arévalo", entryYear: 2020, riskIndex: 64, risk: "medio", referralState: "remitir" },
  { code: "20221001", name: "Camila Gómez", entryYear: 2022, riskIndex: 58, risk: "medio", referralState: "no remitido" },
  { code: "20241005", name: "Kevin Méndez", entryYear: 2024, riskIndex: 35, risk: "bajo", referralState: "no remitido" },
];

const riskColumns: Array<DataTableColumn<RiskStudentRow>> = [
  { id: "code", header: "Código", cell: (row) => row.code },
  { id: "name", header: "Estudiante", cell: (row) => row.name },
  { id: "entryYear", header: "Año ingreso", cell: (row) => row.entryYear },
  { id: "riskIndex", header: "Índice de riesgo", cell: (row) => `${row.riskIndex}%` },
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
  {
    id: "referralState",
    header: "Estado de remitir",
    cell: (row) => (
      <StatusPill
        label={row.referralState.toUpperCase()}
        tone={
          row.referralState === "remitido"
            ? "success"
            : row.referralState === "remitir"
            ? "warning"
            : "neutral"
        }
      />
    ),
  },
  {
    id: "actions",
    header: "Acciones",
    cell: () => (
      <div className={styles.smallActions}>
        <Button variant="secondary" leftIcon={<Send size={14} />}>Remitir a bienestar</Button>
        <Button variant="secondary" leftIcon={<UserRoundSearch size={14} />}>Ver perfil</Button>
      </div>
    ),
  },
];

const riskFilters: Array<DataTableFilter<RiskStudentRow>> = [
  {
    id: "risk",
    label: "Riesgo",
    options: [
      { label: "Alto", value: "alto" },
      { label: "Medio", value: "medio" },
      { label: "Bajo", value: "bajo" },
    ],
    predicate: (row, selectedValue) => row.risk === selectedValue,
  },
  {
    id: "referralState",
    label: "Estado remisión",
    options: [
      { label: "Remitir", value: "remitir" },
      { label: "Remitido", value: "remitido" },
      { label: "No remitido", value: "no remitido" },
    ],
    predicate: (row, selectedValue) => row.referralState === selectedValue,
  },
];

export function RiskOfDropoutSection() {
  const handleExportRiskReport = () => {
    downloadCsv(
      "estudiantes-riesgo-desercion.csv",
      [
        "Codigo",
        "Estudiante",
        "Año ingreso",
        "Indice de riesgo",
        "Riesgo",
        "Estado de remitir",
      ],
      riskRows.map((row) => [
        row.code,
        row.name,
        row.entryYear,
        `${row.riskIndex}%`,
        row.risk,
        row.referralState,
      ]),
    );
  };

  return (
    <DashboardSectionShell
      eyebrow="Detección temprana"
      title="Riesgo de deserción"
      description="Agrupa las señales de alerta para priorizar a los estudiantes con mayor probabilidad de abandono y definir acciones de contención."
      metrics={[
        { label: "Riesgo alto", value: "18" },
        { label: "Riesgo medio", value: "44" },
        { label: "Bajo riesgo", value: "1,022" },
      ]}
    >
      <DashboardDataTable
        title="Estudiantes en riesgo"
        description="Consulta y gestiona los casos para remisión o intervención temprana."
        rows={riskRows}
        rowKey={(row) => row.code}
        columns={riskColumns}
        filters={riskFilters}
        defaultPageSize={5}
        pageSizeOptions={[5, 10]}
        searchPlaceholder="Buscar por código o estudiante..."
        searchPredicate={(row, value) => row.code.toLowerCase().includes(value) || row.name.toLowerCase().includes(value)}
        footer={
          <Button variant="primary" leftIcon={<FileDown size={16} />} onClick={handleExportRiskReport}>
            Generar reporte (CSV)
          </Button>
        }
      />
    </DashboardSectionShell>
  );
}