import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { ROLE_LABELS } from "@/lib/permissions";
import { PasswordForm } from "@/components/admin/SingletonForms";

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <>
      <div className="adm-head">
        <div>
          <span className="adm-crumb"><Link href="/admin">Tableau de bord</Link></span>
          <h1>Mon compte</h1>
          <p>{user.name} · {user.email} · {ROLE_LABELS[user.role]}</p>
        </div>
      </div>
      <PasswordForm />
    </>
  );
}
