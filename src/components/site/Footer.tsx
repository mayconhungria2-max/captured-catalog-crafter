import { Link } from "@tanstack/react-router";
import { STORE, whatsappLink } from "@/lib/store-config";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/60 pb-24 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground">Paraguas para todos los días de lluvia: con cortina, compactos, clásicos, infantiles y premium.</p>
        </div>
        <div>
          <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-normal">Tienda</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/categorias" className="hover:text-primary">Todas las categorías</Link></li>
            <li><Link to="/categoria/$slug" params={{ slug: "con-cortina" }} className="hover:text-primary">Con cortina</Link></li>
            <li><Link to="/categoria/$slug" params={{ slug: "infantiles" }} className="hover:text-primary">Infantiles</Link></li>
            <li><Link to="/guia-de-tallas" className="hover:text-primary">Guía de tallas</Link></li>
            <li><Link to="/favoritos" className="hover:text-primary">Favoritos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-normal">Ayuda</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/seguimiento-pedido" className="hover:text-primary">Seguir mi pedido</Link></li>
            <li><Link to="/faq" className="hover:text-primary">Preguntas frecuentes</Link></li>
            <li><Link to="/politicas/$slug" params={{ slug: "cambios-y-devoluciones" }} className="hover:text-primary">Cambios y devoluciones</Link></li>
            <li><Link to="/politicas/$slug" params={{ slug: "envio" }} className="hover:text-primary">Política de envíos</Link></li>
            <li><Link to="/politicas/$slug" params={{ slug: "privacidad" }} className="hover:text-primary">Privacidad</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-normal">Habla con nosotros</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/nosotros" className="hover:text-primary">Sobre Mr Guarda Chuva</Link></li>
            <li><Link to="/contacto" className="hover:text-primary">Contacto</Link></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-primary">WhatsApp {STORE.whatsappDisplay}</a></li>
            <li><a href={STORE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Instagram {STORE.instagramHandle}</a></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">España · EUR · Compras pendientes de habilitación</p>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()}Mr Guarda Chuva. Todos los derechos reservados.</div>
    </footer>
  );
}
