"use client";

import { useAuth } from "@/contexts/auth-context";
import { useApiClient } from "@/hooks/useApiClient";
import { useEffect, useState } from "react";

interface Student {
  id: string;
  student_id_internal: string;
  first_name: string;
  last_name: string;
  email: string;
  program: string;
  risk_level: "LOW" | "MEDIUM" | "HIGH";
}

/**
 * Ejemplo de componente que:
 * 1. Verifica autenticación
 * 2. Consume API con token automático
 * 3. Renderiza datos seguros
 */
export function ExampleAuthenticatedComponent() {
  const { user, isAuthenticated } = useAuth();
  const api = useApiClient();

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "DIRECTOR") {
      setError("No tienes permisos para ver estudiantes");
      setLoading(false);
      return;
    }

    // Cargar estudiantes con el token incluido automáticamente
    const loadStudents = async () => {
      try {
        const response = await api.get("/students?limit=10");
        setStudents(response.data.data);
      } catch (err: any) {
        if (err.response?.status === 401) {
          setError("Tu sesión ha expirado. Por favor, inicia sesión nuevamente.");
        } else if (err.response?.status === 403) {
          setError("No tienes permisos para ver este recurso");
        } else {
          setError(err.message || "Error al cargar estudiantes");
        }
      } finally {
        setLoading(false);
      }
    };

    loadStudents();
  }, [isAuthenticated, user?.role, api]);

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (error) {
    return <div style={{ color: "red" }}>{error}</div>;
  }

  if (!isAuthenticated) {
    return <div>Por favor, inicia sesión</div>;
  }

  return (
    <div>
      <h2>Estudiantes (Usuario: {user?.name})</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Programa</th>
            <th>Riesgo</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.student_id_internal}</td>
              <td>
                {student.first_name} {student.last_name}
              </td>
              <td>{student.email}</td>
              <td>{student.program}</td>
              <td
                style={{
                  color:
                    student.risk_level === "HIGH"
                      ? "red"
                      : student.risk_level === "MEDIUM"
                        ? "orange"
                        : "green",
                }}
              >
                {student.risk_level}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
