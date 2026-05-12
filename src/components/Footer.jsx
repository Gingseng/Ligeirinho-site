export default function Footer() {
  return (
    <footer className="bg-[#05060b] py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div className="space-y-5">
          <p className="text-2xl font-black uppercase tracking-[0.18em] text-primary">Ligeirinho</p>
          <p className="text-sm uppercase tracking-[0.28em] text-white/50">Transporte Executivo</p>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            Transporte executivo empresarial e de malotes com segurança, agilidade e profissionalismo para empresas.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.28em] text-white">Links rápidos</h3>
          <nav className="mt-4 grid gap-3 text-sm text-white/60">
            <a href="#home" className="hover:text-white">Início</a>
            <a href="#portfolio" className="hover:text-white">Portfólio</a>
            <a href="#services" className="hover:text-white">Serviços</a>
            <a href="#request" className="hover:text-white">Solicitar</a>
            <a href="#about" className="hover:text-white">Sobre</a>
            <a href="#contact" className="hover:text-white">Contato</a>
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.28em] text-white">Redes sociais</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {['WA', 'IG', 'FB'].map((item) => (
              <span key={item} className="grid h-11 w-11 place-items-center rounded-3xl bg-white/10 text-xs font-black uppercase text-white shadow-sm">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.24em] text-white/40">
            © 2026 Ligeirinho. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
