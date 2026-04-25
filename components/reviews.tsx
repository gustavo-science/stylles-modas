const reviews = [
  {
    name: "Arte d Dani Braga",
    badge: "Guia Local",
    time: "um ano atrás",
    stars: 5,
    text: "Ótimo atendimento e não tem como sair daqui sem pelo menos uma blusinha, amooooo",
    initials: "AD",
  },
  {
    name: "FAbiana Da silva",
    badge: "Guia Local",
    time: "2 anos atrás",
    stars: 5,
    text: "Melhor lugar pra encontrar roupas modernas!",
    initials: "FA",
  },
  {
    name: "Rose Canadas",
    badge: "Cliente",
    time: "3 anos atrás",
    stars: 5,
    text: "Várias opções de roupas e ótimo preço. Adorei a diversidade de looks disponíveis na loja.",
    initials: "RC",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} estrelas`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "fill-primary text-primary" : "fill-muted text-muted"}`}
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="avaliacoes" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase text-primary mb-3">
            O que dizem
          </span>
          <h2 className="font-serif text-4xl font-bold text-foreground text-balance">
            Avaliações de Clientes
          </h2>
          <p className="font-sans text-muted-foreground mt-3 max-w-md mx-auto leading-relaxed">
            Mais de 25 avaliações com nota média de 4,8 estrelas no Google.
          </p>
        </div>

        {/* Summary banner */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 rounded-2xl px-8 py-6 mb-12"
          style={{ background: "oklch(0.96 0.025 15)" }}
        >
          <div className="text-center">
            <p className="font-serif text-6xl font-bold text-primary">4,8</p>
            <Stars count={5} />
            <p className="font-sans text-xs text-muted-foreground mt-1">25 avaliações no Google</p>
          </div>
          <div className="hidden sm:block w-px h-16 bg-border" />
          <div className="flex flex-col gap-2 text-sm font-sans text-foreground/70 text-center sm:text-left">
            <p>&#34;Várias opções de roupas e ótimo preço&#34;</p>
            <p>&#34;Melhor lugar pra encontrar roupas modernas&#34;</p>
            <p>&#34;Ótimo atendimento, amooooo&#34;</p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-sans font-bold text-sm shrink-0">
                  {r.initials}
                </div>
                <div>
                  <p className="font-sans font-semibold text-sm text-foreground">{r.name}</p>
                  <p className="font-sans text-xs text-muted-foreground">
                    {r.badge} · {r.time}
                  </p>
                </div>
              </div>
              <Stars count={r.stars} />
              <p className="font-sans text-sm text-foreground/80 mt-3 leading-relaxed">&#34;{r.text}&#34;</p>
            </article>
          ))}
        </div>

        <p className="text-center font-sans text-xs text-muted-foreground mt-8">
          Avaliações coletadas via Google Maps
        </p>
      </div>
    </section>
  )
}
