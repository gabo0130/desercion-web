import Image from "next/image";
import { LoginForm } from "../components/molecules";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.loginSection}>
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <span className={styles.loginTag}>
              Iniciar sesión
            </span>
            <h2 className={styles.loginTitle}>
              Bienvenido
            </h2>
            <p className={styles.loginDescription}>
              Usa tus credenciales institucionales para entrar al sistema de forma segura.
            </p>
          </div>

          <LoginForm />
        </div>
      </section>

      <section className={styles.brandSection}>
        <div className={styles.brandGlow} />

        <div className={styles.brandTop}>
          <div className={styles.brandBadge}>
            <Image src="/logoUfps.png" alt="UFPS" width={64} height={64} className={styles.brandLogo} />
            <div>
              <strong className={styles.brandStrong}>
                Universidad Francisco de Paula Santander
              </strong>
            </div>
          </div>

          <div className={styles.brandContent}>
            <span className={styles.brandWelcome}>
              Bienvenido
            </span>
            <h1 className={styles.brandTitle}>
              Sistema de gestion de alertas tempranas de desercion.
            </h1>
            <p className={styles.brandDescription}>
              Un espacio para monitorear y analizar indicadores clave relacionados con la deserción estudiantil, facilitando la toma de decisiones informadas para mejorar la retención y el éxito académico.
            </p>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.footerRule} />
          <p className={styles.footerText}>
            Desarrollado por el equipo INDIOTECH de innovación tecnológica de la UFPS, comprometidos con la excelencia académica y el bienestar estudiantil.
          </p>
        </div>
      </section>

    </main>
  );
}
