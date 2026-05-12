const whatsappUrl = "https://wa.me/5567993018518";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#101010] py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.75fr_1fr_0.75fr] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-primary">
            Fale conosco
          </p>
          <h2 className="mt-3 text-4xl font-black leading-tight">
            Estamos prontos para te atender!
          </h2>
          <p className="mt-4 text-white/70">
            Chame no WhatsApp ou preencha o formulário ao lado.
          </p>
          <a
            href={whatsappUrl}
            className="mt-8 inline-block rounded-lg bg-primary px-7 py-4 text-sm font-black uppercase text-black transition hover:-translate-y-0.5"
          >
            Chamar no WhatsApp
          </a>
        </div>

        <form className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="contactName" placeholder="Seu nome" />
            <input name="email" placeholder="Seu e-mail" />
            <input name="contactPhone" placeholder="Telefone / WhatsApp" />
            <input name="subject" placeholder="Assunto" />
          </div>
          <textarea name="message" rows="5" placeholder="Mensagem" />
          <button
            type="button"
            className="rounded-lg bg-primary py-4 text-sm font-black uppercase text-black transition hover:-translate-y-0.5"
          >
            Enviar mensagem
          </button>
        </form>

        <address className="space-y-5 not-italic text-sm text-white/75">
          <div>
            <p className="font-black uppercase text-primary">Telefone / WhatsApp</p>
            <p>(67) 99301-8518</p>
          </div>
          <div>
            <p className="font-black uppercase text-primary">Atendimento</p>
            <p>24 horas todos os dias</p>
          </div>
        </address>
      </div>
    </section>
  );
}
