const originalAsset36 = { url: "/images/reviews/avaliacao-cliente-video-capa.webp" } as const;
const originalAsset37 = { url: "/images/reviews/avaliacao-cliente-video.mp4" } as const;
const originalAsset38 = { url: "/images/reviews/azul-aberto.webp" } as const;
const originalAsset39 = { url: "/images/reviews/branco-cabo.webp" } as const;
const originalAsset40 = { url: "/images/reviews/branco-fechado.webp" } as const;
const originalAsset41 = { url: "/images/reviews/cliente-preto-aberto.webp" } as const;
const originalAsset42 = { url: "/images/reviews/interno-reforcado.webp" } as const;
const originalAsset43 = { url: "/images/reviews/marinho-mesa.webp" } as const;
const originalAsset44 = { url: "/images/reviews/transparente-aberto.webp" } as const;
const originalAsset45 = { url: "/images/reviews/transparente-rosa-fechado.webp" } as const;
const originalAsset46 = { url: "/images/reviews/transparente-rua.webp" } as const;
const originalAsset47 = { url: "/images/reviews/vermelho-aberto.webp" } as const;
import { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
const azul = { url: originalAsset38.url };
const preto = { url: originalAsset41.url };
const interno = { url: originalAsset42.url };
const transpRosa = { url: originalAsset45.url };
const transpAberto = { url: originalAsset44.url };
const transpRua = { url: originalAsset46.url };
const branco = { url: originalAsset40.url };
const brancoCabo = { url: originalAsset39.url };
const vermelho = { url: originalAsset47.url };
const video = { url: originalAsset37.url };
const videoCapa = { url: originalAsset36.url };
const marinho = { url: originalAsset43.url };

type Review = { id: string; author: string; variant?: string; rating: number; comment: string; photo: string; photoAlt: string; video?: string };

const REVIEWS: Review[] = [
  { id: "v1", author: "T**a", variant: "Rojo", rating: 5, comment: "Llegó todo perfecto, el color es precioso y el mango es muy firme. ¡Me ha gustado mucho!", photo: videoCapa.url, photoAlt: "Vídeo de una clienta mostrando el paraguas rojo", video: video.url },
  { id: "1", author: "M**S *** R**A", variant: "Negro", rating: 5, comment: "Me ha gustado, es muy ligero y funciona tal y como indica la descripción. Material de muy buena calidad.", photo: preto.url, photoAlt: "Cliente sonriendo con un paraguas negro abierto en la calle" },
  { id: "2", author: "f**z", variant: "Gris", rating: 5, comment: "Me ha encantado, el color es precioso, está muy reforzado y cumple con todo lo que promete. 10/10", photo: interno.url, photoAlt: "Interior gris con varillas amarillas reforzadas" },
  { id: "3", author: "A**a", variant: "Azul", rating: 5, comment: "El paraguas es muy bonito. Resistente, de dos colores, uno por fuera y otro por dentro. La tela es buena y el mango se abre y se cierra para poder colgarlo. Tiene un tamaño estupendo y las varillas son muy buenas.", photo: azul.url, photoAlt: "Paraguas azul abierto" },
  { id: "4", author: "J**e", variant: "Transparente rosa", rating: 5, comment: "Es precioso, llegó bien embalado y es muy resistente. ¡A mi hija le ha encantado!", photo: transpRosa.url, photoAlt: "Paraguas transparente con borde rosa cerrado en la mano" },
  { id: "5", author: "C**a", variant: "Blanco", rating: 5, comment: "Muy elegante, se abre y se cierra con el botón facilísimamente. Cabe en el bolso.", photo: brancoCabo.url, photoAlt: "Paraguas blanco automático cerrado" },
  { id: "6", author: "R**o", variant: "Rojo", rating: 5, comment: "Grande y firme, aguantó el viento fuerte sin darse la vuelta. Lo recomiendo.", photo: vermelho.url, photoAlt: "Paraguas rojo y negro abierto" },
  { id: "7", author: "B**a", variant: "Transparente", rating: 5, comment: "Se ve todo incluso con lluvia, me encanta el modelo de burbuja. Llegó antes de lo previsto.", photo: transpRua.url, photoAlt: "Clienta en la calle con un paraguas transparente con borde rosa" },
  { id: "8", author: "L**s", variant: "Azul marino", rating: 5, comment: "Compacto, ligero y el mecanismo automático funciona muy bien. Llegó bien protegido.", photo: marinho.url, photoAlt: "Paraguas compacto azul marino cerrado junto al embalaje" },
  { id: "9", author: "P**i", variant: "Blanco", rating: 4, comment: "Bonito y bien acabado, la funda también está genial.", photo: branco.url, photoAlt: "Paraguas blanco cerrado con funda" },
  { id: "10", author: "D**a", variant: "Transparente", rating: 5, comment: "Estructura firme y muy fácil de abrir. Exactamente como en la foto.", photo: transpAberto.url, photoAlt: "Paraguas transparente abierto en el suelo" },
];

const PAGE = 4;

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`h-4 w-4 ${n <= value ? "fill-gold text-gold" : "text-border"}`} />
      ))}
    </span>
  );
}

export function CustomerReviews() {
  const [shown, setShown] = useState(PAGE);
  const avg = REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length;
  return (
    <section aria-labelledby="reviews-title" className="mx-auto max-w-7xl px-4 pt-16">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-normal text-gold">Quienes ya han comprado</p>
          <h2 id="reviews-title" className="text-3xl font-semibold text-wine md:text-4xl">Opiniones de clientes</h2>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-2xl font-semibold text-wine">{avg.toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
          <Stars value={Math.round(avg)} />
          <span className="text-muted-foreground">({REVIEWS.length})</span>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {REVIEWS.slice(0, shown).map((r) => (
          <li key={r.id} className="overflow-hidden rounded-2xl border border-border bg-card">
            {r.video ? (
              <video src={r.video} poster={r.photo} controls muted playsInline preload="none" aria-label={r.photoAlt} className="aspect-[4/5] w-full bg-secondary object-cover" />
            ) : (
            <img src={r.photo} alt={r.photoAlt} loading="lazy" decoding="async" width={600} height={750} className="aspect-[4/5] w-full object-cover" />
            )}
            <div className="space-y-2 p-3 sm:p-4">
              <Stars value={r.rating} />
              <p className="text-sm leading-relaxed text-foreground">“{r.comment}”</p>
              <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">{r.author}</span>{r.variant ? ` · ${r.variant}` : ""}</p>
            </div>
          </li>
        ))}
      </ul>
      {shown < REVIEWS.length && (
        <div className="mt-6 text-center">
          <Button variant="outline" className="rounded-full px-6" onClick={() => setShown((s) => s + PAGE)}>Ver más opiniones</Button>
        </div>
      )}
    </section>
  );
}
