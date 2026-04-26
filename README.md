# Desercion Web

Aplicacion web para el seguimiento del riesgo de desercion estudiantil y la gestion de intervenciones academicas y de bienestar.

## Objetivo del proyecto

Centralizar en una sola plataforma la informacion de estudiantes, su nivel de riesgo de desercion y el flujo de remisiones, para facilitar decisiones oportunas del programa academico y de Bienestar Universitario.

## Descripcion

Este proyecto esta construido con Next.js y TypeScript, siguiendo una arquitectura frontend modular y escalable. El sistema permite:

- Visualizar indicadores y paneles del estado general.
- Consultar estudiantes y su riesgo de desercion.
- Gestionar remisiones y seguimiento de casos.
- Proteger rutas por autenticacion y roles.
- Consumir una API unificada mediante un cliente HTTP centralizado.

## Tecnologias principales

- Next.js
- React
- TypeScript
- Axios
- React Query
- Jest + Testing Library

## Requisitos previos

- Node.js 20 o superior recomendado
- npm 10 o superior recomendado

## Como correr el proyecto

1. Instala dependencias:

```bash
npm install
```

2. Configura variables de entorno en un archivo `.env.local` (por ejemplo):

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Abre la aplicacion en:

```text
http://localhost:3000
```

## Scripts disponibles

- `npm run dev`: ejecuta la app en modo desarrollo.
- `npm run build`: genera la compilacion de produccion.
- `npm run start`: levanta la app compilada.
- `npm run lint`: ejecuta el analisis estatico con ESLint.
- `npm run test`: ejecuta pruebas unitarias.
- `npm run coverage`: genera reporte de cobertura.

## Licencia

Este proyecto esta bajo la licencia MIT. Consulta el archivo `LICENSE` para mas detalles.
