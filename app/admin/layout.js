import admin from "@/lib/admin";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default function AdminLayout({ children }) {
  try {
    admin.requireAdmin(headers());
  } catch (err) {
    redirect("/");
  }

  return (
    <section className="p-4">
      <h1 className="text-xl font-bold mb-4">Espace admin</h1>
      {children}
    </section>
  );
}
