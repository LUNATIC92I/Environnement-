import Image from "next/image";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { Emblem } from "@/components/site/Emblem";
import { LoginForm } from "@/components/admin/LoginForm";
import "../admin.css";

export const metadata = { title: "Connexion à l'administration", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ suite?: string }> }) {
  if (await currentUser()) redirect("/admin");
  const { suite } = await searchParams;
  return (
    <div className="adm-login">
      <div className="adm-login__visual">
        <Image src="/images/foret-brume.webp" alt="" fill priority sizes="55vw" />
        <div>
          <p className="eyebrow eyebrow--light">Espace sécurisé</p>
          <h2>Administration du portail institutionnel</h2>
          <p>Accès réservé aux agents habilités du Ministère de l&apos;Environnement, de la Pêche et du Développement Durable. Toute connexion est journalisée.</p>
        </div>
      </div>
      <div className="adm-login__form">
        <div style={{ width: "min(400px, 100%)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "2rem" }}>
            <Emblem className="brand__mark" />
            <div>
              <strong style={{ fontFamily: "var(--font-serif)", color: "var(--forest)", fontSize: "1.1rem" }}>Connexion</strong>
              <div className="muted" style={{ fontSize: "0.85rem" }}>République du Tchad</div>
            </div>
          </div>
          <LoginForm next={suite ?? ""} />
        </div>
      </div>
    </div>
  );
}
