import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./sign-out-button";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="/"><span className="brand-mark">W</span><span>WINE NOTES</span></a>
        <SignOutButton />
      </nav>
      <section className="dashboard-welcome">
        <p className="eyebrow">TU ESPACIO PERSONAL</p>
        <h1>Tu biblioteca<br /><em>de vinos.</em></h1>
        <p className="hero-copy">Sesión iniciada como {user.email}. Este es el espacio privado desde donde vas a organizar tus notas de cata.</p>
        <div className="dashboard-empty">
          <span className="empty-mark">W</span>
          <h2>Tu próxima degustación empieza acá.</h2>
          <p>En el siguiente paso vamos a habilitar la creación y el guardado de tus fichas.</p>
        </div>
      </section>
    </main>
  );
}