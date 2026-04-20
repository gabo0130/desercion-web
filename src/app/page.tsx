import Image from "next/image";
import { LoginForm } from "../components/molecules";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        alignItems: "stretch",
        background: "linear-gradient(135deg, #f4f6f9 0%, #edf2ff 100%)",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <section
        style={{
          display: "grid",
          placeItems: "center",
          padding: "32px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 560,
            background: "rgba(255,255,255,0.86)",
            backdropFilter: "blur(18px)",
            borderRadius: 32,
            border: "1px solid rgba(255,255,255,0.8)",
            boxShadow: "0 30px 70px rgba(16,24,40,0.12)",
            padding: 32,
            display: "grid",
            gap: 24,
          }}
        >
          <div style={{ display: "grid", gap: 10 }}>
            <span
              style={{
                color: "#E50F21",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Iniciar sesión
            </span>
            <h2 style={{ margin: 0, fontSize: 34, lineHeight: 1.05, color: "#101828" }}>
              Bienvenido
            </h2>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#667085", maxWidth: 440 }}>
              Usa tus credenciales institucionales para entrar al sistema de forma segura.
            </p>
          </div>

          <LoginForm />
        </div>
      </section>

      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#E50F21",
          color: "#FFFFFF",
          padding: "56px 48px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "auto -120px -120px auto",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
            filter: "blur(4px)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, display: "grid", gap: 24, maxWidth: 420 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              width: "fit-content",
              padding: "12px 16px",
              borderRadius: 20,
              background: "rgba(255,255,255,0.14)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Image src="/logoUfps.png" alt="UFPS" width={64} height={64} style={{ objectFit: "contain" }} />
            <div>
              <strong style={{ margin: 0, fontSize: 16, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Universidad Francisco de Paula Santander
              </strong>
            </div>
          </div>

          <div style={{ display: "grid", gap: 18 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                width: "fit-content",
                padding: "8px 12px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.16)",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Bienvenido
            </span>
            <h1 style={{ margin: 0, fontSize: 52, lineHeight: 0.95, letterSpacing: "-0.04em" }}>
              Sistema de gestion de alertas tempranas de desercion.
            </h1>
            <p style={{ margin: 0, maxWidth: 360, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.88)" }}>
              Un espacio para monitorear y analizar indicadores clave relacionados con la deserción estudiantil, facilitando la toma de decisiones informadas para mejorar la retención y el éxito académico.
            </p>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gap: 14,
            maxWidth: 420,
            color: "rgba(255,255,255,0.88)",
            fontSize: 14,
            lineHeight: 1.7,
          }}
        >
          <div style={{ height: 1, width: 72, background: "rgba(255,255,255,0.4)" }} />
          <p style={{ margin: 0 }}>
            Desarrollado por el equipo INDIOTECH de innovación tecnológica de la UFPS, comprometidos con la excelencia académica y el bienestar estudiantil.
          </p>
        </div>
      </section>

    </main>
  );
}
