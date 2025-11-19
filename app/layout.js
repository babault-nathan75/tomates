import "./globals.css";
import { getUserFromHeaders } from "@/lib/auth";
import { headers } from "next/headers";

export const metadata = {
  title: "My Rotten Tomatoes",
  description: "Films & avis",
};

export default function RootLayout({ children }) {
  const user = getUserFromHeaders(headers());

  return (
    <html lang="fr">
      <body className="min-h-screen bg-black text-white">
        <header className="border-b border-neutral-800">
          <nav className="max-w-6xl mx-auto p-4 flex gap-4 items-center">
            <a href="/" className="hover:text-purple-600 transition border-purple-800 hover:border-b-2 hover:border-l-0 hover:border-r-0 hover:border-t-0">Accueil</a>

        
            {user?.role === "admin" && (
              <>
                <a href="/admin/movies" className="hover:text-purple-600 transition border-purple-800 hover:border-b-2 hover:border-l-0 hover:border-r-0 hover:border-t-0">Films</a>
                <a href="/admin/users" className="hover:text-purple-600 transition border-purple-800 hover:border-b-2 hover:border-l-0 hover:border-r-0 hover:border-t-0">Users</a>
              </>
            )}

            <a href="/favorites" className="hover:text-purple-600 transition border-purple-800 hover:border-b-2 hover:border-l-0 hover:border-r-0 hover:border-t-0">Mes favoris</a>
            <a href="/account" className="hover:text-purple-600 transition border-purple-800 hover:border-b-2 hover:border-l-0 hover:border-r-0 hover:border-t-0">Mon compte</a>

            <div className="ml-auto flex items-center gap-3">
              {user ? (
                <>
                  <span className="text-sm text-purple-600 border border-purple-800 px-3 py-1 rounded">
                    {user.email}
                  </span>
                  <form action="/api/auth/logout" method="post">
                    <button
                      type="submit"
                      className="text-sm border border-purple-600 px-3 py-1 rounded hover:bg-purple-600 hover:text-white transition"
                    >
                      Logout
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <a href="/login" className="text-sm border border-purple-600 px-3 py-1 rounded hover:bg-purple-600 hover:text-white transition">Login</a>
                  <a href="/register" className="text-sm border border-purple-600 px-3 py-1 rounded hover:bg-purple-600 hover:text-white transition">Register</a>
                </>
              )}
            </div>
          </nav>
        </header>

        <main className="mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
