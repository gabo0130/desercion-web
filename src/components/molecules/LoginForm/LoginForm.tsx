"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button, Input } from "../../atoms";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputs}>
        <Input
          label="Correo institucional"
          type="email"
          placeholder="usuario@ufps.edu.co"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <Input
          label="Contraseña"
          type="password"
          placeholder="Ingresa tu contraseña"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>

      <div className={styles.row}>
        <label className={styles.remember}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            className={styles.checkbox}
          />
          Recordarme
        </label>

        <Link href="#" className={styles.forgotLink}>
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" className={styles.submitButton}>
        Ingresar al sistema
      </Button>

      <p className={styles.footerText}>
        Al continuar aceptas las políticas de acceso institucional de la UFPS.
      </p>
    </form>
  );
}