"use client";

import { CirclePlus, Upload } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../atoms";
import { fetchStudents } from "@/apis/desercion-api";
import type { StudentResponse } from "@/apis/interfaces/desercion-api";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";

type StudentRow = StudentResponse;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function riskTone(level: StudentResponse["risk_level"]) {
  return level === "HIGH" ? "danger" : level === "MEDIUM" ? "warning" : "success";
}

export function StudentsSection() {
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadStudents = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetchStudents({ limit: 100, page: 1 });

        if (controller.signal.aborted) {
          return;
        }

        setStudents(response.data);
        setSelectedStudentId(response.data[0]?.id ?? "");
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError instanceof Error ? loadError.message : "No fue posible cargar estudiantes");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadStudents();

    return () => controller.abort();
  }, []);

  const selectedStudent = useMemo(
    () => students.find((student) => student.id === selectedStudentId) ?? students[0],
    [students, selectedStudentId],
  );

  const tableColumns: Array<DataTableColumn<StudentRow>> = [
    { id: "student_id_internal", header: "Código", cell: (row) => row.student_id_internal },
    { id: "name", header: "Estudiante", cell: (row) => `${row.first_name} ${row.last_name}` },
    { id: "program", header: "Programa", cell: (row) => row.program },
    { id: "cohort", header: "Cohorte", cell: (row) => row.cohort },
    { id: "risk_score", header: "Score", cell: (row) => row.risk_score.toFixed(2) },
    {
      id: "enrollment_status",
      header: "Estado",
      cell: (row) => <StatusPill label={row.enrollment_status} tone="neutral" />,
    },
    {
      id: "risk_level",
      header: "Riesgo",
      cell: (row) => <StatusPill label={row.risk_level} tone={riskTone(row.risk_level)} />,
    },
  ];

  const tableFilters: Array<DataTableFilter<StudentRow>> = [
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
      id: "enrollment_status",
      label: "Estado",
      options: [
        { label: "Activo", value: "ACTIVE" },
        { label: "Inactivo", value: "INACTIVE" },
        { label: "Graduado", value: "GRADUATED" },
        { label: "Retirado", value: "WITHDRAWN" },
      ],
      predicate: (row, selectedValue) => row.enrollment_status === selectedValue,
    },
  ];

  const footer = isLoading ? (
    <span className={styles.cardText}>Cargando estudiantes desde la API...</span>
  ) : error ? (
    <span className={styles.cardText}>{error}</span>
  ) : (
    <span className={styles.cardText}>Datos cargados desde GET /students.</span>
  );

  return (
    <DashboardSectionShell
      eyebrow="Gestión académica"
      title="Estudiantes"
      description="Consulta el padrón real de estudiantes desde la API y cruza su estado, cohorte y nivel de riesgo sin depender de datos simulados."
      actions={[
        { icon: <CirclePlus size={16} />, label: "Registrar estudiante", variant: "primary" },
        { icon: <Upload size={16} />, label: "Importar listado" },
      ]}
    >
      <DashboardDataTable
        title="Listado de estudiantes"
        description="Haz clic en una fila para ver el perfil de la persona seleccionada."
        rows={students}
        rowKey={(row) => row.id}
        columns={tableColumns}
        filters={tableFilters}
        defaultPageSize={10}
        pageSizeOptions={[10, 20, 50]}
        searchPlaceholder="Buscar por código, nombre o programa..."
        searchPredicate={(row, value) => {
          const term = value.toLowerCase();
          return (
            row.student_id_internal.toLowerCase().includes(term)
            || `${row.first_name} ${row.last_name}`.toLowerCase().includes(term)
            || row.program.toLowerCase().includes(term)
            || row.cohort.toLowerCase().includes(term)
          );
        }}
        onRowClick={(row) => setSelectedStudentId(row.id)}
        footer={footer}
      />

      <div className={styles.detailGrid}>
        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Perfil del estudiante</h3>
          {selectedStudent ? (
            <div className={styles.fieldList}>
              <div className={styles.fieldRow}><span className={styles.fieldLabel}>Nombre</span><strong>{selectedStudent.first_name} {selectedStudent.last_name}</strong></div>
              <div className={styles.fieldRow}><span className={styles.fieldLabel}>Código</span><strong>{selectedStudent.student_id_internal}</strong></div>
              <div className={styles.fieldRow}><span className={styles.fieldLabel}>Programa</span><strong>{selectedStudent.program}</strong></div>
              <div className={styles.fieldRow}><span className={styles.fieldLabel}>Cohorte</span><strong>{selectedStudent.cohort}</strong></div>
              <div className={styles.fieldRow}><span className={styles.fieldLabel}>Correo</span><strong>{selectedStudent.email}</strong></div>
              <div className={styles.fieldRow}><span className={styles.fieldLabel}>Teléfono</span><strong>{selectedStudent.phone || "No registrado"}</strong></div>
            </div>
          ) : (
            <p className={styles.cardText}>No hay estudiantes cargados.</p>
          )}
        </article>

        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Riesgo y estado</h3>
          <p className={styles.cardText}>Estos datos vienen de la respuesta del backend para el recurso <strong>/students</strong>.</p>
          {selectedStudent ? (
            <>
              <p>
                <StatusPill label={selectedStudent.risk_level} tone={riskTone(selectedStudent.risk_level)} />
              </p>
              <div className={styles.fieldList}>
                <div className={styles.fieldRow}><span className={styles.fieldLabel}>Estado académico</span><strong>{selectedStudent.enrollment_status}</strong></div>
                <div className={styles.fieldRow}><span className={styles.fieldLabel}>Score de riesgo</span><strong>{selectedStudent.risk_score.toFixed(2)}</strong></div>
                <div className={styles.fieldRow}><span className={styles.fieldLabel}>Creado</span><strong>{formatDate(selectedStudent.created_at)}</strong></div>
                <div className={styles.fieldRow}><span className={styles.fieldLabel}>Actualizado</span><strong>{formatDate(selectedStudent.updated_at)}</strong></div>
              </div>
            </>
          ) : null}
          <div className={styles.smallActions}>
            <Button variant="primary">Remitir a bienestar</Button>
            <Button variant="secondary">Ver perfil completo</Button>
          </div>
        </article>

        <article className={styles.card}>
          <h3 className={styles.cardTitle}>Fuente de datos</h3>
          <p className={styles.cardText}>Se consume la API real y ya no hay datos fijos en este panel.</p>
          <div className={styles.fieldList}>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Endpoint</span><strong>GET /students</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Límite inicial</span><strong>100</strong></div>
            <div className={styles.fieldRow}><span className={styles.fieldLabel}>Filtro base</span><strong>Cliente</strong></div>
          </div>
        </article>
      </div>
    </DashboardSectionShell>
  );
}
