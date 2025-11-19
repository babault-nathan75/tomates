

"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    // <-- pas d’annotation TS en .js
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!r.ok) {
        const data = await r.json().catch(() => ({}));
        setError(data?.error || "Login failed");
        return;
      }
      location.href = "/";
    } catch {
      setError("Une erreur réseau est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-[#200052] min-h-screen flex flex-col justify-between">
      <form
        onSubmit={submit}
        className="flex flex-col items-center gap-3 bg-[#270082] w-[85%] max-w-[350px] mx-auto p-4 rounded-[20px] shadow-lg"
      >
        <h1 className="pt-1 text-white text-2xl md:text-4xl font-bold tracking-widest">
          Se connecter
        </h1>
        {error ? <p className="text-red-400 text-sm">{error}</p> : null}

        <div className="flex flex-col gap-1 w-full">
          <label className="text-white text-[14px] font-medium" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            placeholder="you@email.com"
            className="w-full text-white bg-[#270082] focus:border-white outline-none py-2 px-4 text-sm rounded-[40px] border-2 border-[#7A0BC0]"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>

        <div className="flex flex-col gap-1 w-full">
          <label
            className="text-white text-[14px] font-medium"
            htmlFor="password"
          >
            Mot de passe
          </label>
          <input
            id="password"
            placeholder="********"
            className="w-full text-white bg-[#270082] focus:border-white outline-none py-2 px-4 text-sm rounded-[40px] border-2 border-[#7A0BC0]"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-[70%] md:w-[200px] h-[45px] bg-gradient-to-r from-[#7A0BC0] to-[#FA58B6] rounded-[8px] shadow-md flex justify-center items-center text-white text-lg font-bold tracking-wide hover:opacity-90 transition disabled:opacity-60"
        >
          {loading ? "Connexion…" : "Login"}
        </button>

        <span className="text-white text-[12px] md:text-[13px] font-medium tracking-tight text-center">
          Pas de compte ?{" "}
          <span className="text-[#FA58B6] cursor-pointer underline">
            <Link href="/register">Créer un compte</Link>
          </span>
        </span>
      </form>
      {/* ... ton second SVG ... */}
    </section>
  );
}
