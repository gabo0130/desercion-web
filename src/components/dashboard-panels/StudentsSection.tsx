"use client";

import { useMemo, useState } from "react";
import { CirclePlus, Upload } from "lucide-react";
import { Button } from "../atoms";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";

type StudentRisk = "alto" | "medio" | "bajo";

type StudentRow = {
  code: string;
  name: string;
  career: string;
  approvedCredits: number;
  semester: number;
  gpa: number;
  risk: StudentRisk;
  entryYear: number;
};

type GradeRecord = {
  subject: string;
  period: string;
  score: number;
};

const studentRows: StudentRow[] = [
  {
    code: "20221001",
    name: "Camila Gómez",
    career: "Ingeniería de Sistemas",
    approvedCredits: 84,
    semester: 6,
    gpa: 3.4,
    risk: "medio",
    entryYear: 2022,
  },
  {
    code: "20211011",
    name: "Julián Pabón",
    career: "Trabajo Social",
    approvedCredits: 62,
    semester: 5,
    gpa: 2.8,
    risk: "alto",
    entryYear: 2021,
  },
  {
    code: "20231021",
    name: "Laura Quintero",
    career: "Psicología",
    approvedCredits: 40,
    semester: 3,
    gpa: 4.0,
    risk: "bajo",
    entryYear: 2023,
  },
  {
    code: "20201088",
    name: "David Arévalo",
    career: "Derecho",
    approvedCredits: 98,
    semester: 8,
    gpa: 3.2,
    risk: "medio",
    entryYear: 2020,
  },
  {
    code: "20221045",
    name: "María Solano",
    career: "Contaduría Pública",
    approvedCredits: 71,
    semester: 6,
    gpa: 2.6,
    risk: "alto",
    entryYear: 2022,
  },
  {
    code: "20241005",
    name: "Kevin Méndez",
    career: "Administración",
    approvedCredits: 20,
    semester: 2,
    gpa: 3.9,
    risk: "bajo",
    entryYear: 2024,
  },
];

const gradeRecordsByStudent: Record<string, GradeRecord[]> = {
  "20221001": [
    { subject: "Estructuras de Datos", period: "2025-2", score: 3.9 },
    { subject: "Base de Datos", period: "2025-2", score: 3.2 },
    { subject: "Programación Web", period: "2025-2", score: 2.9 },
  ],
  "20211011": [
    { subject: "Intervención Social", period: "2025-2", score: 2.7 },
    { subject: "Investigación II", period: "2025-2", score: 3.1 },
    { subject: "Práctica Comunitaria", period: "2025-2", score: 2.5 },
  ],
  "20231021": [
    { subject: "Psicología del Desarrollo", period: "2025-2", score: 4.1 },
    { subject: "Estadística", period: "2025-2", score: 3.8 },
    { subject: "Neuropsicología", period: "2025-2", score: 3.7 },
  ],
  "20201088": [
    { subject: "Derecho Penal", period: "2025-2", score: 3.0 },
    { subject: "Derecho Laboral", period: "2025-2", score: 3.4 },
    { subject: "Consultorio Jurídico", period: "2025-2", score: 3.1 },
  ],
  "20221045": [
    { subject: "Contabilidad III", period: "2025-2", score: 2.8 },
    { subject: "Costos", period: "2025-2", score: 2.9 },
    { subject: "Tributaria", period: "2025-2", score: 3.0 },
  ],
  "20241005": [
    { subject: "Fundamentos de Administración", period: "2025-2", score: 4.2 },
    { subject: "Matemática Financiera", period: "2025-2", score: 3.8 },
    { subject: "Microeconomía", period: "2025-2", score: 3.9 },
  ],
};

const tableColumns: Array<DataTableColumn<StudentRow>> = [
  { id: "code", header: "Código", cell: (row) => row.code },
  { id: "name", header: "Estudiante", cell: (row) => row.name },
  { id: "credits", header: "Créditos aprobados", cell: (row) => row.approvedCredits },
  { id: "semester", header: "Semestre", cell: (row) => row.semester },
  { id: "gpa", header: "Promedio", cell: (row) => row.gpa.toFixed(2) },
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
  { id: "entryYear", header: "Año ingreso", cell: (row) => row.entryYear },
];

const tableFilters: Array<DataTableFilter<StudentRow>> = [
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
    id: "semester",
    label: "Semestre",
    options: [
      { label: "1-2", value: "low" },
      { label: "3-5", value: "mid" },
      { label: "6+", value: "high" },
    ],
    predicate: (row, selectedValue) => {
      if (selectedValue === "low") {
        return row.semester <= 2;
      }
      if (selectedValue === "mid") {
        return row.semester >= 3 && row.semester <= 5;
      }
      return row.semester >= 6;
    },
  },
];

export function StudentsSection() {
  const [selectedStudentCode, setSelectedStudentCode] = useState(studentRows[0]?.code ?? "");

  const selectedStudent = useMemo(
    () => studentRows.find((student) => student.code === selectedStudentCode) ?? studentRows[0],
    [selectedStudentCode],
  );

  const selectedGrades = gradeRecordsByStudent[selectedStudent.code] ?? [];

  const getGradeClassName = (score: number) => {
    if (score < 3) {
      return styles.gradeLow;
    }
    if (score <= 3.5) {
      return styles.gradeMedium;
    }
    return styles.gradeHigh;
  };

  return (
    <DashboardSectionShell
      eyebrow="Gestión académica"
      title="Estudiantes"
      description="Consolida la información de matrícula, permanencia y avance académico para ajustar la atención según riesgo."
      actions={[
        {
          icon: <CirclePlus size={16} />,
          label: "Registrar estudiante",
          variant: "primary",
        },
        { icon: <Upload size={16} />, label: "Importar listado" },
      ]}
    >
      <DashboardDataTable
        title="Listado de estudiantes"
        description="Haz clic en una fila para ver el perfil y el historial académico detallado."
        rows={studentRows}
        rowKey={(row) => row.code}
        columns={tableColumns}
        filters={tableFilters}
        defaultPageSize={5}
        pageSizeOptions={[5, 10, 20]}
        searchPlaceholder="Buscar por código, estudiante o programa..."
        searchPredicate={(row, value) => {
          const term = value.toLowerCase();
          return (
            row.code.toLowerCase().includes(term)
            || row.name.toLowerCase().includes(term)
            || row.career.toLowerCase().includes(term)
          );
        }}
        onRowClick={(row) => setSelectedStudentCode(row.code)}
        footer={<span className={styles.cardText}>Mostrando datos demo para integración temprana.</span>}
      />

      <div className={styles.detailGrid}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Perfil del estudiante</h3>
          <div className={styles.fieldList}>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Nombre</span><strong>{selectedStudent.name}</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Código</span><strong>{selectedStudent.code}</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Programa</span><strong>{selectedStudent.career}</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Semestre</span><strong>{selectedStudent.semester}</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Créditos</span><strong>{selectedStudent.approvedCredits}</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Promedio</span><strong>{selectedStudent.gpa.toFixed(2)}</strong></div>
          </div>
        </article>

        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Índice de riesgo y remisión</h3>
          <p className={styles.cardText}>Nivel de riesgo actual del estudiante seleccionado.</p>
          <p>
            <StatusPill
              label={selectedStudent.risk.toUpperCase()}
              tone={
                selectedStudent.risk === "alto"
                  ? "danger"
                  : selectedStudent.risk === "medio"
                  ? "warning"
                  : "success"
              }
            />
          </p>
          <div className={styles.smallActions}>
            <Button variant="primary">Remitir a bienestar</Button>
            <Button variant="secondary">Ver perfil completo</Button>
          </div>
        </article>

        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Historial académico detallado</h3>
          <table className={styles.gradeTable}>
            <thead>
              <tr>
                <th>Materia</th>
                <th>Periodo</th>
                <th>Nota</th>
              </tr>
            </thead>
            <tbody>
              {selectedGrades.map((record) => (
                <tr key={`${record.subject}-${record.period}`}>
                  <td>{record.subject}</td>
                  <td>{record.period}</td>
                  <td className={getGradeClassName(record.score)}>{record.score.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </div>
    </DashboardSectionShell>
  );
}
