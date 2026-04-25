import { ShoppingBag } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-accent" />
          <span className="font-serif text-lg font-bold tracking-wide">Stylle&apos;S Modas</span>
        </div>

        <p className="font-sans text-sm text-primary-foreground/60 text-center">
          Av. das Rosas, 622b — Birigui - SP &nbsp;·&nbsp; (18) 99795-8802
        </p>

        <p className="font-sans text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Stylle&apos;S Modas. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
