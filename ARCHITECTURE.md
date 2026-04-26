# Arquitectura Frontend - Seguimiento de Deserción

## Patrón de Diseño
Atomic Design para la estructura visual, con separación clara entre UI, lógica de integración y servicios de dominio.

## Estructura de Carpetas

- components/
  - atoms/
  - molecules/
  - organisms/
  - templates/

- modules/
  - auth/
  - dominio académico y de seguimiento/

- apis/
  Cliente HTTP único con Axios

- services/
  Lógica de negocio del frontend

- hooks/
  Hooks reutilizables

- types/
  Tipos TypeScript globales

- utils/
  Funciones de ayuda

## Principios
- Un solo punto de entrada público para la API.
- El frontend no debe conocer la topología interna de los microservicios.
- Separación de responsabilidades.
- Componentes reutilizables y testeables.
- Contratos tipados para consumo de datos.

## Contrato de Integración
- La URL base de la API se obtiene desde `NEXT_PUBLIC_API_BASE_URL`.
- Axios concentra interceptores, headers y manejo común de errores.
- Cualquier gateway o BFF debe ser invisible para el frontend.

## Backlog Técnico Por Fases

### Fase 1. Base de plataforma
Objetivo: dejar el frontend listo para consumir una API única sin acoplarse a detalles internos del backend.

- Como equipo frontend, necesitamos un contrato de API único para centralizar base URL, headers, autenticación y errores.
- Como equipo frontend, necesitamos un cliente Axios compartido para no duplicar lógica de consumo en módulos o hooks.
- Como equipo frontend, necesitamos una capa de autenticación y control de roles para proteger rutas y acciones sensibles.
- Como equipo frontend, necesitamos una estructura de navegación base para distinguir estudiantes, riesgo, remisiones, reportes y bienestar.

### Fase 2. Núcleo funcional RF01-RF14
Objetivo: cubrir los casos de uso principales del Director del Programa.

- Como Director del Programa, necesito registrar estudiantes para iniciar su seguimiento académico.
- Como Director del Programa, necesito consultar y actualizar estudiantes para mantener la información vigente.
- Como Director del Programa, necesito inhabilitar o eliminar estudiantes cuando aplique para conservar calidad de datos.
- Como Director del Programa, necesito cargar estudiantes por `.xlsx` para acelerar la operación inicial.
- Como Director del Programa, necesito consultar el riesgo de deserción para priorizar intervención.
- Como Director del Programa, necesito ver el tablero general para tomar decisiones rápidas.
- Como Director del Programa, necesito generar reportes filtrables para analizar cohortes y periodos.
- Como Director del Programa, necesito registrar remisiones y reportes docentes para documentar la trazabilidad del caso.

### Fase 3. Seguimiento y automatización RF15-RF25
Objetivo: cerrar el ciclo de atención con Bienestar Universitario y automatizar estados críticos.

- Como Bienestar Universitario, necesito consultar estudiantes remitidos para dar seguimiento oportuno.
- Como Bienestar Universitario, necesito registrar observaciones, asistencia e inasistencia para documentar el caso.
- Como Bienestar Universitario, necesito actualizar estados de atención para reflejar el avance real del proceso.
- Como Bienestar Universitario, necesito anular observaciones erróneas para mantener integridad del historial.
- Como sistema, necesito enviar recordatorios mensuales a estudiantes Inasistentes durante un semestre para intentar reactivar el proceso.
- Como sistema, necesito cerrar automáticamente casos Inasistentes al vencer el periodo sin reactivación para evitar expedientes abiertos indefinidamente.
- Como Bienestar Universitario, necesito consultar Inasistentes y Cerrados para sostener trazabilidad y seguimiento.

### Fase 4. Observabilidad y calidad
Objetivo: preparar el producto base para operación confiable y mantenimiento.

- Como equipo técnico, necesitamos trazabilidad de acciones críticas para auditar cambios en estudiantes, remisiones y estados.
- Como equipo técnico, necesitamos pruebas de componentes y flujos de navegación para evitar regresiones.
- Como equipo técnico, necesitamos validar estados vacíos, carga y error en cada módulo para mejorar resiliencia.
- Como equipo técnico, necesitamos documentar decisiones y contratos para que el frontend y el backend evolucionen sin contradicción.