"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button, Input } from "../../atoms";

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
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18, width: "100%" }}>
      <div style={{ display: "grid", gap: 14 }}>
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

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <label
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13,
            fontWeight: 600,
            color: "#667085",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            style={{ width: 16, height: 16, accentColor: "#3D5EE1" }}
          />
          Recordarme
        </label>

        <Link
          href="#"
          style={{
            color: "#E50F21",
            textDecoration: "none",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" style={{ width: "100%", borderRadius: 14, padding: "14px 16px" }}>
        Ingresar al sistema
      </Button>

      <p
        style={{
          margin: 0,
          fontSize: 12,
          lineHeight: 1.6,
          color: "#667085",
          textAlign: "center",
        }}
      >
        Al continuar aceptas las políticas de acceso institucional de la UFPS.
      </p>
    </form>
  );
}