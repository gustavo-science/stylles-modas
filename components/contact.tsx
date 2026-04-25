import { MapPin, Phone, Clock, Instagram } from "lucide-react"

const hours = [
  { day: "Segunda a Sexta", time: "Verifique pelo WhatsApp" },
  { day: "Sábado", time: "Manhã (pico entre 9h–12h)" },
  { day: "Domingo", time: "Fechado" },
]

export default function Contact() {
  return (
    <section
      id="contato"
      className="py-20"
      style={{ background: "oklch(0.96 0.025 15)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase text-primary mb-3">
            Fale Conosco
          </span>
          <h2 className="font-serif text-4xl font-bold text-foreground text-balance">
            Onde nos encontrar
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Info card */}
          <div className="bg-card border border-border rounded-3xl p-8 shadow-sm flex flex-col gap-7">
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-sans font-semibold text-sm text-foreground">Endereço</p>
                <p className="font-sans text-sm text-muted-foreground mt-1 leading-relaxed">
                  Av. das Rosas, 622b<br />
                  Núcleo Hab. Ivone Alves Palma<br />
                  Birigui - SP, 16203-185
                </p>
                <a
                  href="https://maps.google.com/?q=Stylle'S+Modas+Birigui+SP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-xs font-sans font-semibold text-primary hover:underline"
                >
                  Ver no Google Maps →
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-sans font-semibold text-sm text-foreground">Telefone / WhatsApp</p>
                <a
                  href="tel:+5518997958802"
                  className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors mt-1 block"
                >
                  (18) 99795-8802
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="w-full">
                <p className="font-sans font-semibold text-sm text-foreground mb-2">Horários</p>
                <div className="flex flex-col gap-1.5">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <span className="font-sans text-sm text-foreground/70">{h.day}</span>
                      <span className="font-sans text-sm text-muted-foreground text-right">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-sans font-semibold text-sm text-foreground">Redes Sociais</p>
                <p className="font-sans text-sm text-muted-foreground mt-1">
                  Acompanhe nossas novidades no Instagram
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp / CTA card */}
          <div className="flex flex-col gap-5">
            <div className="bg-primary rounded-3xl p-8 text-primary-foreground shadow-lg flex flex-col items-start">
              <Phone className="w-8 h-8 mb-4 opacity-80" />
              <h3 className="font-serif text-2xl font-bold mb-2">Mande uma mensagem</h3>
              <p className="font-sans text-sm leading-relaxed opacity-80 mb-6">
                Tire dúvidas sobre peças, preços e disponibilidade direto pelo WhatsApp.
                Respondemos rapidinho!
              </p>
              <a
                href="https://wa.me/5518997958802"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-foreground text-primary font-sans font-bold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Abrir WhatsApp
              </a>
            </div>

            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden shadow-sm border border-border aspect-video">
              <img
                src="https://placehold.co/600x340?text=Localização+Stylle%27S+Modas+Av+das+Rosas+622b+Birigui+SP"
                alt="Localização da Stylle'S Modas na Av. das Rosas 622b, Birigui, SP"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
