const items = [
  {
    title: "Vestidos",
    desc: "Looks sofisticados para todas as ocasiões.",
    img: "https://placehold.co/400x500?text=Vestidos+femininos+modernos+estampados+e+lisos+para+ocasioes+especiais+e+dia+a+dia",
    alt: "Vestidos femininos modernos estampados e lisos para ocasiões especiais e dia a dia",
  },
  {
    title: "Blusas & Tops",
    desc: "Leveza e estilo para o dia a dia.",
    img: "https://placehold.co/400x500?text=Blusas+e+tops+femininos+modernos+coloridos+leves+e+estilosos+para+o+dia+a+dia",
    alt: "Blusas e tops femininos modernos, coloridos e leves para o dia a dia",
  },
  {
    title: "Calças & Shorts",
    desc: "Conforto sem abrir mão da elegância.",
    img: "https://placehold.co/400x500?text=Calcas+e+shorts+femininos+modernos+confortaveis+e+elegantes+em+variadas+cores",
    alt: "Calças e shorts femininos modernos, confortáveis e elegantes em variadas cores",
  },
  {
    title: "Conjuntos",
    desc: "Looks prontos para arrasas em qualquer evento.",
    img: "https://placehold.co/400x500?text=Conjuntos+femininos+modernos+coordenados+estilosos+para+eventos+e+ocasioes+especiais",
    alt: "Conjuntos femininos modernos e coordenados para eventos e ocasiões especiais",
  },
]

export default function Collection() {
  return (
    <section id="colecao" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase text-primary mb-3">
            Nossas Peças
          </span>
          <h2 className="font-serif text-4xl font-bold text-foreground text-balance">
            Coleção em Destaque
          </h2>
          <p className="font-sans text-muted-foreground mt-3 max-w-md mx-auto leading-relaxed">
            Peças selecionadas com estilo e qualidade para todos os momentos da sua vida.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {items.map((item) => (
            <div key={item.title} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3 shadow-sm">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 rounded-2xl" />
              </div>
              <h3 className="font-serif text-base font-bold text-foreground">{item.title}</h3>
              <p className="font-sans text-sm text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-14 rounded-2xl bg-secondary flex flex-col md:flex-row items-center justify-between gap-6 px-8 py-7">
          <div>
            <p className="font-serif text-xl font-bold text-foreground">Não encontrou o que procura?</p>
            <p className="font-sans text-sm text-muted-foreground mt-1">
              Entre em contato e tire todas as suas dúvidas.
            </p>
          </div>
          <a
            href="https://wa.me/5518997958802"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-primary text-primary-foreground font-sans font-semibold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
