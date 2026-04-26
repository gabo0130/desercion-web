# Instrucciones de GitHub Copilot - Plataforma de Alertas de Deserción

## Contexto del Proyecto

**Objetivo General:**
Plataforma web para el seguimiento académico y el análisis de riesgo de deserción estudiantil en la Universidad Francisco de Paula Santander (UFPS).

**Tipo de Proyecto:** Frontend web institucional con integración a una API unificada.

**Usuario Final Principal:** Director del Programa y Bienestar Universitario.

**Arquitectura Objetivo:**
- Frontend separado en Next.js.
- Backend dividido en microservicios.
- Exposición pública única mediante una sola URL de API, idealmente resuelta por un gateway o BFF.
- El frontend no debe conocer la topología interna de los microservicios.

## Aclaraciones de Consistencia

- El objetivo funcional real gira en torno a estudiantes, riesgo de deserción, remisiones, reportes docentes, seguimiento de Bienestar Universitario y trazabilidad.
- La URL pública de consumo debe ser una sola; si internamente hay microservicios, esa complejidad debe quedar detrás del backend.
- La integración HTTP del frontend debe centralizarse en un cliente Axios compartido.

---

## Stack Técnico

- **Framework:** Next.js 16.1.6 con React 19.2.3
- **Lenguaje:** TypeScript 5
- **Estado:** React Query 5.90.21 para estado remoto
- **HTTP Client:** Axios 1.13.5
- **Estilos:** TailwindCSS 4
- **Testing:** Jest 30 + React Testing Library 16
- **Componentes:** Dnd (drag-and-drop) de @hello-pangea/dnd

---

### Arquitectura Frontend

### Patrón de Diseño: Atomic Design + Separación por Capas

```
src/
├── components/          # Componentes UI organizados por tamaño
│   ├── atoms/          # Botones, inputs, iconos básicos
│   ├── molecules/      # Formularios, nav items, cards simples
│   ├── organisms/      # Sidebar, layouts, componentes complejos
│   ├── templates/      # Templates completos de páginas
│   └── dashboard-tokens.ts  # Tokens de diseño centralizados
├── modules/            # Lógica por feature
│   ├── auth/          # Autenticación y autorización
│   └── ...            # Features del dominio académico y de seguimiento
├── contexts/           # Context API (AuthContext)
├── hooks/             # Custom hooks reutilizables
├── services/          # Lógica de negocio centralizada
├── apis/               # Clientes HTTP (apiClient con interceptores)
├── types/             # Tipos TypeScript globales
└── utils/             # Funciones de utilidad
```

### Principios Clave

1. **Separation of Concerns:** Componentes, lógica, datos separados
2. **DRY (Don't Repeat Yourself):** Extraer patrones repetidos a hooks/utilidades
3. **Type Safety:** TypeScript fuerte en todas partes
4. **Reusability:** Componentes y hooks reutilizables
5. **Testability:** Código fácil de testear

---

## Patrones de Código

### 1. Componentes Funcionales con TypeScript

```typescript
// ✅ CORRECTO
import { ReactNode } from "react";

interface AlertCardProps {
  studentName: string;
  riskLevel: "high" | "medium" | "low";
  onDismiss: () => void;
  children?: ReactNode;
}

export default function AlertCard({ 
  studentName, 
  riskLevel, 
  onDismiss,
  children 
}: AlertCardProps) {
  const colorMap = {
    high: "bg-red-100 border-red-500",
    medium: "bg-yellow-100 border-yellow-500",
    low: "bg-green-100 border-green-500",
  };

  return (
    <div className={`border-l-4 p-4 ${colorMap[riskLevel]}`}>
      <h3 className="font-bold">{studentName}</h3>
      {children}
      <button onClick={onDismiss} className="text-sm text-gray-600">
        Descartar
      </button>
    </div>
  );
}
```

### 2. Custom Hooks

```typescript
// ✅ CORRECTO: Hook para lógica de búsqueda
import { useState } from "react";

export function useStudentSearch(initialQuery = "") {
  const [query, setQuery] = useState(initialQuery);

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery);
  };

  return { query, setQuery: handleSearch };
}
```

### 3. React Query para APIs

```typescript
// ✅ CORRECTO: Hook que usa React Query
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/apis/client";

interface AlertData {
  id: string;
  studentName: string;
  riskLevel: "high" | "medium" | "low";
}

export function useAlerts() {
  return useQuery<AlertData[]>({
    queryKey: ["alerts"],
    queryFn: () => apiClient.get("/alerts").then(res => res.data),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}
```

### 4. Servicios para Lógica Compleja

```typescript
// ✅ CORRECTO: Servicio centralizado
import { apiClient } from "@/apis/client";

export const alertService = {
  getAtRiskStudents: async () => {
    const response = await apiClient.get("/alerts/at-risk");
    return response.data;
  },

  dismissAlert: async (alertId: string) => {
    await apiClient.post(`/alerts/${alertId}/dismiss`);
  },

  exportReport: async (filters: FilterOptions) => {
    const response = await apiClient.post("/alerts/export", filters, {
      responseType: "blob",
    });
    return response.data;
  },
};
```

### 5. Cliente HTTP Unificado

```typescript
// ✅ CORRECTO: Un solo cliente Axios para toda la app
import { apiClient } from "@/apis/client";

export const studentService = {
  list: async () => {
    const response = await apiClient.get("/students");
    return response.data;
  },
};
```

Regla operativa:
- El frontend siempre consume una sola URL pública configurada por `NEXT_PUBLIC_API_BASE_URL`.
- Si el backend usa microservicios, esa composición debe resolverse fuera del frontend.
- El cliente Axios debe concentrar interceptores, headers y manejo básico de errores.

### 6. Tipado de Props

```typescript
// ✅ CORRECTO: Props bien tipadas
interface StudentListProps {
  students: Student[];
  onSelectStudent: (id: string) => void;
  isLoading?: boolean;
  error?: Error | null;
}

// ❌ EVITAR: Props sin tipos
function StudentList(props) { ... }

// ❌ EVITAR: Props en `any`
function StudentList(props: any) { ... }
```

---

## Autenticación

### Sistema Actual
- **AuthContext:** Proporciona `user`, `token`, `isAuthenticated`
- **Hook `useAuth()`:** Acceso global a autenticación
- **Axios Interceptor:** Bearer token automático
- **Persistencia:** localStorage + cookies

### Protected Routes
```typescript
// ✅ CORRECTO: Proteger ruta
import { useAuth } from "@/modules/auth/hooks/useAuth";
import { redirect } from "next/navigation";

export default function DashboardPage() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <Spinner />;
  if (!isAuthenticated) return redirect("/");

  return <Dashboard />;
}
```

---

## Objetivos de Backend

El detalle funcional del backend vive en `docs/backend-objectives.md`. Ese documento debe usarse como referencia para el diseño de módulos, entidades, casos de uso, validaciones, eventos y estados de negocio.

Reglas de lectura para backend:
- Mantener alineados los RF01-RF25 con una única fuente de verdad.
- No introducir flujos que contradigan el ciclo de vida de remisión, seguimiento o cierre del caso.
- Cualquier nuevo microservicio debe justificarse por dominio y no por conveniencia técnica aislada.

---

## Testing

### Convención: Component.test.tsx

```typescript
// ✅ CORRECTO: Test de componente
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AlertCard from "./AlertCard";

describe("AlertCard", () => {
  it("debería mostrar el nombre del estudiante", () => {
    render(
      <AlertCard 
        studentName="Juan Pérez" 
        riskLevel="high" 
        onDismiss={() => {}} 
      />
    );
    expect(screen.getByText("Juan Pérez")).toBeInTheDocument();
  });

  it("debería llamar onDismiss al hacer click", async () => {
    const handleDismiss = jest.fn();
    const user = userEvent.setup();
    
    render(
      <AlertCard 
        studentName="Juan" 
        riskLevel="high" 
        onDismiss={handleDismiss} 
      />
    );
    
    await user.click(screen.getByText("Descartar"));
    expect(handleDismiss).toHaveBeenCalled();
  });
});
```

---

## Sistema de Estilos (Obligatorio)

### Objetivo
Mantener estilos separados, escalables y consistentes usando CSS Modules por componente.

### Reglas obligatorias
- No usar `style={{ ... }}` en componentes.
- No definir estilos de componente en `globals.css`.
- Cada componente debe tener su propio archivo `Component.module.css` en su misma carpeta.
- Usar `className` y variantes (`.active`, `.error`, `.primary`) para estados visuales.
- Evitar duplicación: mover patrones repetidos a clases reutilizables del mismo módulo o a utilidades de `src/styles/` cuando aplique.
- Mantener nombres de clase descriptivos por componente (ejemplo: `.header`, `.title`, `.actions`, `.badge`).

### Estructura de carpetas de estilos
```text
src/
├── app/
│   ├── globals.css                # solo reset/base global
│   ├── page.tsx
│   ├── page.module.css
│   └── dashboard/
│       ├── page.tsx
│       └── page.module.css
├── components/
│   └── atoms/
│       └── Button/
│           ├── Button.tsx
│           └── Button.module.css
└── styles/
    ├── base/
    ├── themes/
    └── utils/
```

### Convenciones de implementación
- Importar módulo CSS en cada componente: `import styles from "./Component.module.css"`.
- Componer clases condicionales con template literals o arrays filtrados.
- Reservar `globals.css` para reglas base: `box-sizing`, `html`, `body`, tipografía global mínima.
- Mantener los mismos colores y spacing del diseño actual para evitar regresiones visuales.

---

## Flujo de Autenticación

1. Usuario visita `/` → LoginForm
2. LoginForm envía credentials a `/api/login`
3. Backend retorna `{ token, user }`
4. AuthContext guarda en localStorage y cookies
5. Axios interceptor inyecta `Authorization: Bearer {token}`
6. Usuario redirigido a `/dashboard`
7. ProtectedRoute valida token
8. Logout limpia todo

---

## Estructura de Features (Módulos)

Cada feature sigue este patrón:

```
modules/
└── feature-name/
    ├── hooks/
    │   └── useFeature.ts
    ├── types/
    │   └── Feature.ts
    ├── services/
    │   └── featureService.ts
    └── utils/
        └── featureUtils.ts
```

### Ejemplo: módulo de alertas (a crear)
```
modules/
└── alerts/
    ├── hooks/
    │   ├── useAlerts.ts
    │   ├── useAtRiskStudents.ts
    │   └── useDismissAlert.ts
    ├── types/
    │   └── Alert.ts
    ├── services/
    │   └── alertService.ts
    └── utils/
        └── riskCalculator.ts
```

---

## Instrucciones de Code Style

### Naming Conventions
- **Componentes:** PascalCase (`AlertCard.tsx`)
- **Hooks:** camelCase con `use` (`useAlerts.ts`)
- **Servicios:** camelCase (`alertService.ts`)
- **Tipos:** PascalCase (`Alert.ts`, `AlertCard.ts`)
- **Constantes:** UPPER_SNAKE_CASE (`RISK_LEVELS`, `API_BASE_URL`)

### Imports
- Agrupar: React imports → bibliotecas → imports locales
- Usar alias `@/` para imports desde `src/`
- ```typescript
  import { useQuery } from "@tanstack/react-query";
  import { AlertCard } from "@/components/atoms/AlertCard";
  import { useAlerts } from "@/modules/alerts/hooks";
  ```

### Comentarios
- Explicar **por qué**, no qué
- Comentarios JSDoc para funciones públicas
- ```typescript
  /**
   * Calcula si un estudiante está en riesgo de deserción
   * basandose en asistencia, calificaciones y otros factores
   */
  export function calculateRiskLevel(...): RiskLevel { ... }
  ```

---

## Checklist para Features Nuevas

- [ ] Crear estructura en `src/modules/feature/`
- [ ] Definir tipos en `feature/types/`
- [ ] Crear servicios de API en `feature/services/`
- [ ] Crear hooks en `feature/hooks/`
- [ ] Crear componentes relacionados
- [ ] Escribir tests (mínimo 80% cobertura)
- [ ] Actualizar tipos globales si necesario
- [ ] Documentar en README.md

---

## Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [React Query Docs](https://tanstack.com/query/latest)
- [Atomic Design](https://atomicdesign.bradfrost.com/)
- [TailwindCSS](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Testing Library Docs](https://testing-library.com/)

---

## Comandos Útiles

```bash
npm run dev       # Servidor desarrollo (http://localhost:3000)
npm run build     # Build para producción
npm run lint      # ESLint
npm run test      # Jest
npm run coverage  # Reporte de cobertura
```

---

**Última actualización:** Abril 2026
**Versión de proyecto:** 0.1.0
