"use client";

import { CheckCircle2, Eye } from "lucide-react";
import { Button } from "../atoms";
import { DashboardDataTable, type DataTableColumn, type DataTableFilter, StatusPill } from "./shared";
import styles from "./dashboard-sections.module.css";
import { DashboardSectionShell } from "./DashboardSectionShell";

type ReferralRow = {
    id: string;
    code: string;
    student: string;
    risk: "alto" | "medio" | "bajo";
    referralDate: string;
    reason: string;
    state: "abierta" | "en revisión" | "cerrada";
};

const referralRows: ReferralRow[] = [
    {
        id: "r-01",
        code: "20211011",
        student: "Julián Pabón",
        risk: "alto",
        referralDate: "2026-04-12",
        reason: "Ausentismo repetitivo",
        state: "en revisión",
    },
    {
        id: "r-02",
        code: "20221045",
        student: "María Solano",
        risk: "alto",
        referralDate: "2026-04-10",
        reason: "Bajo rendimiento académico",
        state: "abierta",
    },
    {
        id: "r-03",
        code: "20201088",
        student: "David Arévalo",
        risk: "medio",
        referralDate: "2026-04-07",
        reason: "Factores socioeconómicos",
        state: "cerrada",
    },
];

const referralColumns: Array<DataTableColumn<ReferralRow>> = [
    { id: "code", header: "Código", cell: (row) => row.code },
    { id: "student", header: "Estudiante", cell: (row) => row.student },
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
    { id: "referralDate", header: "Fecha remisión", cell: (row) => row.referralDate },
    { id: "reason", header: "Motivo", cell: (row) => row.reason },
    {
        id: "state",
        header: "Estado",
        cell: (row) => (
            <StatusPill
                label={row.state.toUpperCase()}
                tone={row.state === "cerrada" ? "success" : row.state === "en revisión" ? "info" : "warning"}
            />
        ),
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
        id: "state",
        label: "Estado",
        options: [
            { label: "Abierta", value: "abierta" },
            { label: "En revisión", value: "en revisión" },
            { label: "Cerrada", value: "cerrada" },
        ],
        predicate: (row, selectedValue) => row.state === selectedValue,
    },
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
];

export function ReferralsSection() {
    return (
        <DashboardSectionShell
            eyebrow="Ruta de atención"
            title="Remisiones"
            description="Administra las solicitudes de apoyo, su avance y la respuesta de cada área para cerrar el circuito de intervención sin perder trazabilidad."
            metrics={[
                { label: "Pendientes", value: "14" },
                { label: "En revisión", value: "21" },
                { label: "Aprobadas", value: "67" },
                { label: "Cerradas", value: "95" },
            ]}
        >
            <DashboardDataTable
                title="Remisiones realizadas"
                description="Monitorea estado y acciones por cada caso remitido."
                rows={referralRows}
                rowKey={(row) => row.id}
                columns={referralColumns}
                filters={referralFilters}
                defaultPageSize={5}
                pageSizeOptions={[5, 10]}
                searchPlaceholder="Buscar por código, estudiante o motivo..."
                searchPredicate={(row, value) => {
                    return (
                        row.code.toLowerCase().includes(value)
                        || row.student.toLowerCase().includes(value)
                        || row.reason.toLowerCase().includes(value)
                    );
                }}
                footer={
                    <p className={styles.cardText}>
                        Próximo paso: conectar con remisiones reales y trazabilidad por dependencia.
                    </p>
                }
            />
        </DashboardSectionShell>
    );
}
