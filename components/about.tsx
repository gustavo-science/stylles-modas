import { CheckCircle2, MapPin, ShoppingBag, Truck } from "lucide-react"

const features = [
  { icon: ShoppingBag, label: "Compras na loja" },
  { icon: Truck, label: "Retirada na loja" },
  { icon: CheckCircle2, label: "Ótimos preços" },
  { icon: MapPin, label: "Birigui - SP" },
]

export default function About() {
  return (
    <section
      id="sobre"
      className="py-20"
      style={{ background: "oklch(0.96 0.025 15)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-14 items-center">
        {/* Image side */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-square max-w-sm mx-auto md:mx-0">
            <img
              src="https://placehold.co/480x480?text=Interior+elegante+de+boutique+feminina+com+arara+de+roupas+modernas+iluminacao+quente+e+decor+sofisticado"
              alt="Interior elegante de boutique feminina com arara de roupas modernas, iluminação quente e decor sofisticado"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating card */}
          <div className="absolute -bottom-5 -right-2 md:right-0 bg-white rounded-2xl shadow-lg px-5 py-4 max-w-[160px]">
            <p className="font-serif text-3xl font-bold text-primary">4,8</p>
            <div className="flex gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3 h-3 fill-primary text-primary" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="font-sans text-xs text-muted-foreground mt-1">25 avaliações</p>
          </div>
        </div>

        {/* Text side */}
        <div>
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase text-primary mb-3">
            Sobre nós
          </span>
          <h2 className="font-serif text-4xl font-bold text-foreground text-balance mb-5">
            Moda com estilo e personalidade
          </h2>
          <p className="font-sans text-muted-foreground leading-relaxed mb-4">
            A <strong className="text-foreground">Stylle&apos;S Modas</strong> é referência em moda feminina em Birigui&nbsp;-&nbsp;SP.
            Com um mix cuidadosamente selecionado de peças modernas e preços acessíveis,
            a loja encanta clientes que buscam looks completos e tendências atuais.
          </p>
          <p className="font-sans text-muted-foreground leading-relaxed mb-8">
            Localizada na Av. das Rosas, 622b — Núcleo Hab. Ivone Alves Palma —
            atendemos de segunda a sábado para que você encontre aquela peça especial
            sem precisar sair da cidade.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className="font-sans text-sm text-foreground/80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
