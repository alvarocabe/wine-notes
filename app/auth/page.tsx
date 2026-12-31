"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleResendConfirmation() {
    setBusy(true);
    setMessage("");
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.resend({ type: "signup", email });
    if (error) {
      setError(error.message);
    } else {
      setMessage("Si la cuenta existe y aún no está confirmada, enviamos un nuevo correo. Revisá también Spam.");
    }
    setBusy(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    const supabase = createClient();

    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else if (data.session) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setMessage("Cuenta creada. Revisá tu correo para confirmar la dirección y después iniciá sesión.");
        setMode("login");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError("No pudimos iniciar sesión. Revisá el correo y la contraseña.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    }
    setBusy(false);
  }

  return (
    <main className="auth-shell">
      <a className="brand auth-brand" href="/"><span className="brand-mark">W</span><span>WINE NOTES</span></a>
      <section className="auth-card">
        <p className="eyebrow">TU BIBLIOTECA PERSONAL</p>
        <h1 className="auth-title">{mode === "login" ? "Qué bueno verte." : "Empezá tu biblioteca."}</h1>
        <p className="auth-description">{mode === "login" ? "Ingresá para volver a tus notas de cata." : "Creá tu cuenta y guardá tus descubrimientos."}</p>
        <div className="auth-tabs">
          <button type="button" className={mode === "login" ? "auth-tab active" : "auth-tab"} onClick={() => { setMode("login"); setMessage(""); setError(""); }}>Iniciar sesión</button>
          <button type="button" className={mode === "signup" ? "auth-tab active" : "auth-tab"} onClick={() => { setMode("signup"); setMessage(""); setError(""); }}>Crear cuenta</button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu correo electrónico" />
          <label htmlFor="password">Contraseña</label>
          <input id="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Al menos 6 caracteres" />
          {error && <p className="form-message error-message">{error}</p>}
          {message && <p className="form-message success-message">{message}</p>}
          <button className="primary-button auth-submit" type="submit" disabled={busy}>{busy ? "Un momento..." : mode === "login" ? "Ingresar" : "Crear mi cuenta"} <span>↗</span></button>
        </form>
        {mode === "login" && (
          <button type="button" className="back-link" onClick={handleResendConfirmation} disabled={busy}>
            Reenviar correo de confirmación
          </button>
        )}
        <a className="back-link" href="/">← Volver al inicio</a>
      </section>
      <p className="auth-footnote">WINE NOTES · UNA BIBLIOTECA PARA TUS SENTIDOS</p>
    </main>
  );
}