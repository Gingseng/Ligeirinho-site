import { useEffect, useState } from "react";
import logoImage from "../assets/ligeirinho-logo-pdf.jpg";

const whatsappUrl = "https://wa.me/5567993018518";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    return localStorage.getItem("theme") || "dark";
  });

  const navItems = [
    ["Início", "#home"],
    ["Portfólio", "#portfolio"],
    ["Serviços", "#services"],
    ["Solicitar", "#request"],
    ["Sobre", "#about"],
    ["Contato", "#contact"],
  ];

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05060b]/95 backdrop-blur-3xl shadow-[0_25px_80px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-white transition hover:-translate-y-0.5">
          <img
            src={logoImage}
            alt="Ligeirinho Transporte Executivo"
            className="h-14 w-16 rounded-3xl border border-primary/30 object-cover shadow-[0_18px_45px_rgba(0,0,0,0.18)]"
          />
          <span className="leading-none">
            <span className="block text-2xl font-black uppercase tracking-tight text-primary">
              Ligeirinho
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.35em] text-white/70">
              Transporte Executivo
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold uppercase tracking-[0.24em] text-white/80 lg:flex">
          {navItems.map(([label, href], index) => (
            <a key={href} href={href} className={`transition hover:text-primary ${index === 0 ? "text-primary" : ""}`}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme(nextTheme)}
            aria-label={`Ativar tema ${nextTheme === "light" ? "claro" : "escuro"}`}
            className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/5 text-lg text-white shadow-sm hover:border-primary hover:text-primary"
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>

          <a
            href={whatsappUrl}
            className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-xs font-black uppercase text-black shadow-[0_24px_80px_rgba(0,123,255,0.18)] hover:-translate-y-0.5"
          >
            Chamar agora
          </a>
        </div>
      </div>
    </header>
  );
}
