import { MapPin, Clock, Star } from "lucide-react"

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{ background: "oklch(0.96 0.025 15)" }}
    >
      {/* Decorative circle */}
      <div
        className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "oklch(0.75 0.08 10)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-16 w-[300px] h-[300px] rounded-full opacity-10"
        style={{ background: "oklch(0.55 0.15 10)" }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full grid md:grid-cols-2 gap-12 items-center py-20">
        {/* Text */}
        <div className="z-10">
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-sans font-semibold px-3 py-1 rounded-full mb-5 tracking-widest uppercase">
            <Star className="w-3 h-3 fill-primary" />
            4,8 estrelas · 25 avaliações
          </span>

          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance mb-4">
            Stylle&apos;S<br />
            <span className="text-primary">Modas</span>
          </h1>

          <p className="font-sans text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
            Moda feminina moderna com ótimo preço em Birigui&nbsp;-&nbsp;SP.
            Várias opções de roupas para você arrasar em qualquer ocasião.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <div className="flex items-center gap-1.5 text-sm font-sans text-foreground/70">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>Av. das Rosas, 622b — Birigui</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-sans text-foreground/70">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span>Aberto agora · Fecha 14h</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#colecao"
              className="bg-primary text-primary-foreground font-sans font-semibold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-md"
            >
              Ver Coleção
            </a>
            <a
              href="https://wa.me/5518997958802"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary text-primary font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative z-10 flex justify-center">
          <div className="relative w-72 md:w-96 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://placehold.co/480x640?text=Coleção+feminina+moderna+com+vestidos+coloridos+blusas+e+looks+elegantes+em+loja+boutique"
              alt="Coleção feminina moderna com vestidos coloridos, blusas e looks elegantes"
              className="w-full h-full object-cover"
            />
            {/* Floating tag */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
              <p className="font-serif text-sm font-bold text-primary">Nova Coleção Disponível</p>
              <p className="font-sans text-xs text-muted-foreground mt-0.5">Roupas modernas e acessíveis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
