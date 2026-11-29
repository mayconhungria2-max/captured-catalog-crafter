const originalAsset0 = { url: "/images/products/auto-anel-azul.webp" } as const;
const originalAsset1 = { url: "/images/products/auto-anel-bege.webp" } as const;
const originalAsset2 = { url: "/images/products/auto-anel-cinza.webp" } as const;
const originalAsset3 = { url: "/images/products/auto-anel-preto.webp" } as const;
const originalAsset4 = { url: "/images/products/auto-classico.webp" } as const;
const originalAsset5 = { url: "/images/products/auto-grande.webp" } as const;
const originalAsset6 = { url: "/images/products/auto-mini.webp" } as const;
const originalAsset7 = { url: "/images/products/bubble-transparente-claro.webp" } as const;
const originalAsset8 = { url: "/images/products/bubble-transparente.webp" } as const;
const originalAsset9 = { url: "/images/products/classico-preto.webp" } as const;
const originalAsset10 = { url: "/images/products/classico-verde.webp" } as const;
const originalAsset11 = { url: "/images/products/collage-cortinas.png" } as const;
const originalAsset12 = { url: "/images/products/compacto-cinza.webp" } as const;
const originalAsset13 = { url: "/images/products/compacto-marinho.webp" } as const;
const originalAsset14 = { url: "/images/products/compacto-preto.webp" } as const;
const originalAsset15 = { url: "/images/products/cortina-azul-coroa.webp" } as const;
const originalAsset16 = { url: "/images/products/cortina-floral-amarelo.webp" } as const;
const originalAsset17 = { url: "/images/products/cortina-frozen-lateral.webp" } as const;
const originalAsset18 = { url: "/images/products/cortina-frozen-topo.webp" } as const;
const originalAsset19 = { url: "/images/products/cortina-frozen.webp" } as const;
const originalAsset20 = { url: "/images/products/cortina-lotus-verde.webp" } as const;
const originalAsset21 = { url: "/images/products/cortina-preto-urbano.webp" } as const;
const originalAsset22 = { url: "/images/products/cortina-princesa-rosa.webp" } as const;
const originalAsset23 = { url: "/images/products/floral-rosa.webp" } as const;
const originalAsset24 = { url: "/images/products/infantil-cortina-aranha.png" } as const;
const originalAsset25 = { url: "/images/products/infantil-cortina-rosa.webp" } as const;
const originalAsset26 = { url: "/images/products/infantil-nuvens-azul.webp" } as const;
const originalAsset27 = { url: "/images/products/infantil-nuvens-lilas.webp" } as const;
const originalAsset28 = { url: "/images/products/infantil-nuvens.webp" } as const;
const originalAsset29 = { url: "/images/products/invertido-cinza.webp" } as const;
const originalAsset30 = { url: "/images/products/invertido-marinho.webp" } as const;
const originalAsset31 = { url: "/images/products/premium-preto.webp" } as const;
const originalAsset32 = { url: "/images/products/premium-vinho.webp" } as const;
const originalAsset33 = { url: "/images/products/rua-cortina-rosa.webp" } as const;
const originalAsset34 = { url: "/images/products/uv-lilas.webp" } as const;
const originalAsset35 = { url: "/images/products/uv-rosa.webp" } as const;
const autoAnelPreto = { url: originalAsset3.url };
const autoAnelAzul = { url: originalAsset0.url };
const autoAnelBege = { url: originalAsset1.url };
const autoAnelCinza = { url: originalAsset2.url };
const autoGrande = { url: originalAsset5.url };
const autoMini = { url: originalAsset6.url };
const autoClassico = { url: originalAsset4.url };
const imgClassicoVerde = { url: originalAsset10.url };
const imgCompactoPreto = { url: originalAsset14.url };
const imgCompactoCinza = { url: originalAsset12.url };
const imgBubbleClaro = { url: originalAsset7.url };
const imgNuvensAzul = { url: originalAsset26.url };
const imgNuvensLilas = { url: originalAsset27.url };
const imgInvertidoMarinho = { url: originalAsset30.url };
const imgPremiumPreto = { url: originalAsset31.url };
const imgUvRosa = { url: originalAsset35.url };
const princesaRosa = { url: originalAsset22.url };
const ruaRosa = { url: originalAsset33.url };
const lotusVerde = { url: originalAsset20.url };
const azulCoroa = { url: originalAsset15.url };
const floralAmarelo = { url: originalAsset16.url };
const pretoUrbano = { url: originalAsset21.url };
const frozen = { url: originalAsset19.url };
const frozenTopo = { url: originalAsset18.url };
const frozenLateral = { url: originalAsset17.url };
const infantilCortina = { url: originalAsset25.url };
const classicoPreto = { url: originalAsset9.url };
const compactoMarinho = { url: originalAsset13.url };
const bubble = { url: originalAsset8.url };
const infantilNuvens = { url: originalAsset28.url };
const invertido = { url: originalAsset29.url };
const floralRosa = { url: originalAsset23.url };
const premiumVinho = { url: originalAsset32.url };
const aranha = { url: originalAsset24.url };
const uvLilas = { url: originalAsset34.url };
const collageCortinas = { url: originalAsset11.url };

export const IMAGES = {
  hero: ruaRosa.url,
  heroAlt: collageCortinas.url,
  kids: aranha.url,
};

export type Audience = "feminino" | "masculino" | "infantil" | "unissex";
export type Feature =
  | "com-cortina"
  | "tradicional"
  | "compacto"
  | "automatico"
  | "transparente"
  | "invertido"
  | "anti-vento"
  | "protecao-uv"
  | "premium";

export type Measurements = {
  alturaTotal?: string;
  alturaCobertura?: string;
  alturaCortina?: string;
  diametro?: string;
  larguraBase?: string;
  circunferencia?: string;
  peso?: string;
  alturaUsuario?: string;
  fechado?: string;
};

export const MEASUREMENT_LABELS: Record<keyof Measurements, string> = {
  alturaTotal: "Altura total",
  alturaCobertura: "Altura de la cubierta",
  alturaCortina: "Altura de la cortina",
  diametro: "Diámetro",
  larguraBase: "Anchura de la base",
  circunferencia: "Circunferencia",
  peso: "Peso",
  alturaUsuario: "Altura recomendada del usuario",
  fechado: "Cerrado",
};

export type ColorVariant = {
  name: string;
  swatch: string; // product color shown on the swatch (catalog data)
  image?: string;
  stock: number;
  sku?: string;
};

export type SizeOption = {
  label: string;
  description?: string;
  measurements?: Measurements; // leave empty when the supplier has not confirmed
  priceDelta?: number;
  stock?: number;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  categories: string[];
  audience: Audience[];
  features: Feature[];
  price: number | null;
  urlSlug: string;
  compareAtPrice?: number;
  checkoutUrl?: string;
  images: string[];
  colors: ColorVariant[];
  sizes: SizeOption[];
  popularity: number;
  isNew?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  urlSlug: string;
  image?: string;
};

const ORIGINAL_CATEGORIES: Omit<Category, "urlSlug">[] = [
  { slug: "com-cortina", name: "Paraguas con cortina", short: "Con cortina", image: princesaRosa.url },
  { slug: "tradicionais", name: "Paraguas tradicionales", short: "Tradicionales", image: classicoPreto.url },
  { slug: "transparentes", name: "Paraguas transparentes", short: "Transparentes", image: bubble.url },
  { slug: "infantis", name: "Paraguas infantiles", short: "Infantiles", image: infantilNuvens.url },
  { slug: "femininos", name: "Paraguas de mujer", short: "De mujer", image: floralRosa.url },
  { slug: "masculinos", name: "Paraguas de hombre", short: "De hombre", image: pretoUrbano.url },
  { slug: "automaticos", name: "Paraguas automáticos", short: "Automáticos", image: compactoMarinho.url },
  { slug: "compactos", name: "Paraguas compactos", short: "Compactos", image: uvLilas.url },
  { slug: "invertidos", name: "Paraguas invertidos", short: "Invertidos", image: invertido.url },
  { slug: "resistentes-ao-vento", name: "Resistentes al viento", short: "Resistente al viento", image: premiumVinho.url },
  { slug: "protecao-uv", name: "Con protección UV", short: "Protección UV", image: uvLilas.url },
  { slug: "premium", name: "Premium y exclusivos", short: "Premium", image: azulCoroa.url },
  { slug: "acessorios", name: "Accesorios", short: "Accesorios" },
];

const CORTINA_DESC =
  "Cubierta superior con una cortina transparente que rodea el cuerpo y protege de la lluvia y el viento. Cremallera frontal de arriba abajo para entrar y salir fácilmente, base con aro de remate y mango curvo. Se cierra como un paraguas normal para llevarlo contigo.";

// Diameter of 36 in (≈ 91 cm) is printed on the supplier's photos for these four models.
const CORTINA_SUPPLIER_SIZE: SizeOption = {
  label: "Única",
  description: "Modelo para adultos",
  measurements: { diametro: "91 cm (36 pulgadas)" },
};

const ORIGINAL_PRODUCTS: Omit<Product, "urlSlug">[] = [
  {
    slug: "guarda-chuva-cortina-princesa-rosa",
    name: "Cortina Princesa Rosa",
    tagline: "Diadema dorada, rosas y cortina transparente",
    description: CORTINA_DESC,
    highlights: ["Cubierta con diadema y piedra rosa", "Arabescos dorados con rosas en la cortina", "Cremallera frontal completa", "Protección 360°"],
    categories: ["com-cortina", "femininos", "premium"],
    audience: ["feminino"],
    features: ["com-cortina", "premium"],
    price: 53.10,
    images: [princesaRosa.url, ruaRosa.url],
    colors: [{ name: "Rosa", swatch: "#e65a8d", image: princesaRosa.url, stock: 12, sku: "MGC-CRT-PRN-RS" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 100,
    isNew: true,
  },
  {
    slug: "guarda-chuva-cortina-lotus-verde",
    name: "Cortina Loto Verde",
    tagline: "Flores de loto con adornos dorados",
    description: CORTINA_DESC,
    highlights: ["Cubierta verde con flores de loto", "Ramas doradas en la cortina", "Cremallera verde de arriba abajo", "Mango curvo dorado"],
    categories: ["com-cortina", "femininos"],
    audience: ["feminino"],
    features: ["com-cortina"],
    price: 53.10,
    images: [lotusVerde.url],
    colors: [{ name: "Verde", swatch: "#7fae4a", image: lotusVerde.url, stock: 8, sku: "MGC-CRT-LOT-VD" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 80,
    isNew: true,
  },
  {
    slug: "guarda-chuva-cortina-coroa-azul",
    name: "Cortina Corona Azul",
    tagline: "Corona con perlas y flores azules",
    description: CORTINA_DESC,
    highlights: ["Corona con perlas en la cubierta", "Flores azules y blancas en la cortina", "Detalles dorados", "Protección 360°"],
    categories: ["com-cortina", "femininos", "premium"],
    audience: ["feminino"],
    features: ["com-cortina", "premium"],
    price: 53.10,
    images: [azulCoroa.url],
    colors: [{ name: "Azul", swatch: "#86a6dc", image: azulCoroa.url, stock: 6, sku: "MGC-CRT-COR-AZ" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 85,
  },
  {
    slug: "guarda-chuva-cortina-floral-amarelo",
    name: "Cortina Floral Amarillo",
    tagline: "Peonías rojas y encaje dorado",
    description: CORTINA_DESC,
    highlights: ["Peonía roja en la cubierta", "Encaje floral en la cortina", "Cremallera completa", "Mango curvo"],
    categories: ["com-cortina", "femininos"],
    audience: ["feminino"],
    features: ["com-cortina"],
    price: 53.10,
    images: [floralAmarelo.url],
    colors: [{ name: "Amarillo", swatch: "#f2c230", image: floralAmarelo.url, stock: 5, sku: "MGC-CRT-FLR-AM" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 60,
  },
  {
    slug: "guarda-chuva-cortina-urbano-preto",
    name: "Cortina Urbano Negro",
    tagline: "Protección completa en una versión discreta",
    description:
      "Cubierta negra con cortina transparente lisa, sin estampados, para quienes quieren mantenerse secos de pies a cabeza sin llamar la atención. Ideal para trayectos a pie, paradas de autobús y eventos al aire libre.",
    highlights: ["Cortina transparente lisa", "Cubierta negra", "Diseño discreto", "Protección 360°"],
    categories: ["com-cortina", "masculinos"],
    audience: ["masculino", "unissex"],
    features: ["com-cortina"],
    price: 53.10,
    images: [pretoUrbano.url],
    colors: [{ name: "Negro", swatch: "#1f1f22", image: pretoUrbano.url, stock: 10, sku: "MGC-CRT-URB-PT" }],
    sizes: [{ label: "Única", description: "Modelo para adultos" }],
    popularity: 90,
  },
  {
    slug: "guarda-chuva-cortina-frozen",
    name: "Cortina Frozen",
    tagline: "Castillo de hielo, copos de nieve y cortina transparente",
    description: CORTINA_DESC,
    highlights: [
      "Cúpula con estampado de castillo de hielo",
      "Copos de nieve por toda la cortina",
      "Cremallera frontal de arriba abajo",
      "Base reforzada con aro de remate",
    ],
    categories: ["com-cortina", "femininos"],
    audience: ["feminino"],
    features: ["com-cortina"],
    price: 53.10,
    images: [frozen.url, frozenTopo.url, frozenLateral.url],
    colors: [{ name: "Azul", swatch: "#4f8fd6", image: frozen.url, stock: 9, sku: "MGC-CRT-FRZ-AZ" }],
    sizes: [CORTINA_SUPPLIER_SIZE],
    popularity: 95,
    isNew: true,
  },
  {
    slug: "capa-guarda-chuva-infantil-aranha",
    name: "Infantil con Cortina Araña",
    tagline: "El héroe de la lluvia con telarañas y cortina transparente",
    description:
      "Protección de cuerpo entero para los más pequeños: sombrero transparente con estampado de héroe araña, cortina con telarañas y aro rojo en el bajo. Las manos quedan libres para jugar.",
    highlights: ["Manos libres", "Estampado de héroe araña", "Bajo con aro rojo", "Ligero para niños"],
    categories: ["infantis", "com-cortina"],
    audience: ["infantil"],
    features: ["com-cortina", "transparente"],
    price: 41.48,
    images: [aranha.url],
    colors: [{ name: "Rojo", swatch: "#d62d2d", image: aranha.url, stock: 10, sku: "MGC-INF-CRT-AR" }],
    sizes: [{ label: "Infantil", description: "Para niños" }],
    popularity: 98,
    isNew: true,
  },
  {
    slug: "capa-guarda-chuva-infantil-laco-rosa",
    name: "Infantil con Cortina Lazo Rosa",
    tagline: "Sombrero transparente con lazo y una divertida cortina",
    description:
      "Protección de cuerpo entero pensada para los más pequeños: sombrero transparente con lazo, cortina estampada y aro rosa en el bajo. Las manos quedan libres para jugar.",
    highlights: ["Manos libres", "Estampado divertido", "Bajo con aro rosa", "Ligero para niños"],
    categories: ["infantis", "com-cortina"],
    audience: ["infantil"],
    features: ["com-cortina", "transparente"],
    price: 41.48,
    images: [infantilCortina.url],
    colors: [{ name: "Rosa", swatch: "#ef5f9b", image: infantilCortina.url, stock: 9, sku: "MGC-INF-CRT-RS" }],
    sizes: [{ label: "Infantil", description: "Para niños" }],
    popularity: 75,
    isNew: true,
  },
  {
    slug: "guarda-chuva-classico-cabo-madeira",
    name: "Clásico Mango de Madera",
    tagline: "Mango largo en J y acabado atemporal",
    description:
      "El paraguas de siempre, bien hecho: eje largo, mango curvo de madera y cubierta amplia. Cerrado, puede utilizarse como bastón de apoyo.",
    highlights: ["Mango de madera en J", "Cubierta amplia", "Puntas metálicas", "Uso diario"],
    categories: ["tradicionais", "masculinos"],
    audience: ["masculino", "unissex"],
    features: ["tradicional"],
    price: 19.90,
    images: [classicoPreto.url],
    colors: [
      { name: "Negro", swatch: "#1f1f22", image: classicoPreto.url, stock: 15, sku: "MGC-TRD-CLS-PT" },
      { name: "Verde oscuro", swatch: "#29433a", image: imgClassicoVerde.url, stock: 4, sku: "MGC-TRD-CLS-VE" },
    ],
    sizes: [{ label: "Única" }],
    popularity: 70,
  },
  {
    slug: "guarda-chuva-compacto-automatico",
    name: "Compacto Automático",
    tagline: "Se abre y se cierra con un botón, cabe en la mochila",
    description:
      "Apertura y cierre automáticos con un toque. Plegable en tres secciones, incluye funda y correa de muñeca.",
    highlights: ["Se abre y se cierra con un botón", "Plegable", "Funda protectora", "Correa de muñeca"],
    categories: ["compactos", "automaticos", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["compacto", "automatico", "tradicional"],
    price: 19.90,
    images: [compactoMarinho.url],
    colors: [
      { name: "Azul marino", swatch: "#1f2f57", image: compactoMarinho.url, stock: 20, sku: "MGC-CMP-AUT-AM" },
      { name: "Negro", swatch: "#1f1f22", image: imgCompactoPreto.url, stock: 14, sku: "MGC-CMP-AUT-PT" },
      { name: "Gris", swatch: "#7b7f86", image: imgCompactoCinza.url, stock: 0, sku: "MGC-CMP-AUT-CZ" },
    ],
    sizes: [{ label: "Única" }],
    popularity: 95,
  },
  {
    slug: "guarda-chuva-bubble-transparente",
    name: "Bubble Transparente",
    tagline: "Cúpula profunda transparente con remates rosas",
    description:
      "Diseño de burbuja con laterales más bajos que protegen los hombros y el pelo. Transparente para ver el camino, con ribete y mango rosas.",
    highlights: ["Forma de cúpula", "Visibilidad total", "Ribete rosa", "Mango curvo"],
    categories: ["transparentes", "femininos", "tradicionais"],
    audience: ["feminino"],
    features: ["transparente", "tradicional"],
    price: 19.90,
    images: [bubble.url],
    colors: [
      { name: "Rosa", swatch: "#f2a7bd", image: bubble.url, stock: 18, sku: "MGC-TRS-BBL-RS" },
      { name: "Transparente", swatch: "#e9eef2", image: imgBubbleClaro.url, stock: 7, sku: "MGC-TRS-BBL-TR" },
    ],
    sizes: [{ label: "Única" }],
    popularity: 65,
  },
  {
    slug: "guarda-chuva-infantil-nuvens",
    name: "Infantil Nubes y Estrellas",
    tagline: "Un amarillo alegre para los días grises",
    description:
      "Ligero y colorido, con puntas redondeadas y mango curvo adaptado al tamaño de las manos de los niños.",
    highlights: ["Puntas redondeadas", "Estampado de nubes", "Ligero", "Mango infantil"],
    categories: ["infantis", "tradicionais"],
    audience: ["infantil"],
    features: ["tradicional"],
    price: 14.92,
    images: [infantilNuvens.url],
    colors: [
      { name: "Amarillo", swatch: "#f6cf2a", image: infantilNuvens.url, stock: 16, sku: "MGC-INF-NUV-AM" },
      { name: "Azul", swatch: "#7fb3e6", image: imgNuvensAzul.url, stock: 6, sku: "MGC-INF-NUV-AZ" },
      { name: "Lila", swatch: "#bfa3e0", image: imgNuvensLilas.url, stock: 3, sku: "MGC-INF-NUV-LL" },
    ],
    sizes: [{ label: "Infantil" }],
    popularity: 55,
  },
  {
    slug: "guarda-chuva-invertido-grafite",
    name: "Invertido Grafito",
    tagline: "Se cierra al revés y no gotea en el coche",
    description:
      "Se cierra de dentro hacia fuera, dejando la parte mojada en el interior. Mango en C para dejar las manos libres y doble capa que resiste mejor el viento.",
    highlights: ["Cierre invertido", "Doble capa", "Mango en C", "Se mantiene de pie solo"],
    categories: ["invertidos", "resistentes-ao-vento", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["invertido", "anti-vento", "tradicional"],
    price: 19.90,
    images: [invertido.url],
    colors: [
      { name: "Grafito", swatch: "#4a4c52", image: invertido.url, stock: 11, sku: "MGC-INV-GRF" },
      { name: "Azul marino", swatch: "#1f2f57", image: imgInvertidoMarinho.url, stock: 5, sku: "MGC-INV-AM" },
    ],
    sizes: [{ label: "Única" }],
    popularity: 72,
  },
  {
    slug: "guarda-chuva-compacto-floral-rosa",
    name: "Compacto Floral Rosé",
    tagline: "Estampado romántico para llevar en el bolso",
    description:
      "Rosas en tonos rosa empolvado y mango dorado. Plegable para que quepa en tu bolso de diario.",
    highlights: ["Estampado floral", "Mango dorado", "Plegable", "Correa de muñeca"],
    categories: ["femininos", "compactos"],
    audience: ["feminino"],
    features: ["compacto"],
    price: 19.90,
    images: [floralRosa.url],
    colors: [{ name: "Floral", swatch: "#e8b4c0", image: floralRosa.url, stock: 13, sku: "MGC-CMP-FLR" }],
    sizes: [{ label: "Única" }],
    popularity: 78,
    isNew: true,
  },
  {
    slug: "guarda-chuva-premium-vinho",
    name: "Premium Burdeos",
    tagline: "Varillas reforzadas y mango de madera noble",
    description:
      "Cubierta amplia de color burdeos, varillas de fibra flexible que recuperan su posición tras las ráfagas de viento y mango de madera barnizada.",
    highlights: ["Varillas flexibles", "Mango de madera", "Cubierta amplia", "Acabado premium"],
    categories: ["premium", "resistentes-ao-vento", "tradicionais"],
    audience: ["unissex"],
    features: ["premium", "anti-vento", "tradicional"],
    price: 19.90,
    images: [premiumVinho.url],
    colors: [
      { name: "Burdeos", swatch: "#6b1f2c", image: premiumVinho.url, stock: 4, sku: "MGC-PRM-VN" },
      { name: "Negro", swatch: "#1f1f22", image: imgPremiumPreto.url, stock: 3, sku: "MGC-PRM-PT" },
    ],
    sizes: [{ label: "G", description: "Cubierta amplia" }],
    popularity: 50,
  },
  {
    slug: "guarda-chuva-uv-lilas",
    name: "Automático Protección UV Lila",
    tagline: "Para la lluvia y el sol intenso",
    description:
      "Revestimiento interior plateado que bloquea el sol, apertura automática y tamaño compacto. Un solo paraguas para todo el año.",
    highlights: ["Revestimiento plateado", "Apertura automática", "Compacto", "Lluvia y sol"],
    categories: ["protecao-uv", "compactos", "automaticos", "femininos"],
    audience: ["feminino", "unissex"],
    features: ["protecao-uv", "compacto", "automatico"],
    price: 19.90,
    images: [uvLilas.url],
    colors: [
      { name: "Lila", swatch: "#c7b2e8", image: uvLilas.url, stock: 10, sku: "MGC-UV-LL" },
      { name: "Rosa", swatch: "#f1a9c3", image: imgUvRosa.url, stock: 8, sku: "MGC-UV-RS" },
    ],
    sizes: [{ label: "Única" }],
    popularity: 68,
  },
  {
    slug: "guarda-chuva-automatico-cabo-anel",
    name: "Automático Mango Anilla 12 Varillas",
    tagline: "Se abre y se cierra con un clic, a prueba de viento",
    description:
      "Paraguas automático portátil con 12 varillas reforzadas, tejido 210T con revestimiento de vinilo que repele el agua y bloquea el sol, y mango ergonómico en forma de anilla para colgarlo.",
    highlights: ["12 varillas reforzadas", "Se abre y se cierra con un botón", "Tejido 210T con protección UV", "Mango ergonómico en forma de anilla"],
    categories: ["automaticos", "compactos", "resistentes-ao-vento", "protecao-uv"],
    audience: ["unissex"],
    features: ["automatico", "compacto", "anti-vento", "protecao-uv"],
    price: 19.90,
    images: [autoAnelPreto.url, autoAnelAzul.url, autoAnelBege.url, autoAnelCinza.url],
    colors: [
      { name: "Negro", swatch: "#1f1f22", image: autoAnelPreto.url, stock: 25, sku: "MGC-AUT-ANL-PT" },
      { name: "Azul", swatch: "#4b6a96", image: autoAnelAzul.url, stock: 15, sku: "MGC-AUT-ANL-AZ" },
      { name: "Beis", swatch: "#d8cbb8", image: autoAnelBege.url, stock: 12, sku: "MGC-AUT-ANL-BG" },
      { name: "Gris", swatch: "#6f7277", image: autoAnelCinza.url, stock: 12, sku: "MGC-AUT-ANL-CZ" },
    ],
    sizes: [{ label: "Única" }],
    popularity: 97,
    isNew: true,
  },
  {
    slug: "guarda-chuva-automatico-grande-fibra",
    name: "Automático Grande Fibra de Vidrio",
    tagline: "Cubierta grande para dos personas",
    description:
      "Modelo largo con apertura automática, 12 varillas de fibra de vidrio flexible que no se doblan con el viento y mango de goma antideslizante.",
    highlights: ["12 varillas de fibra de vidrio", "Apertura automática", "Cubierta extragrande", "Mango de goma"],
    categories: ["automaticos", "resistentes-ao-vento", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["automatico", "anti-vento", "tradicional"],
    price: 19.90,
    images: [autoGrande.url],
    colors: [{ name: "Azul marino", swatch: "#1f2f57", image: autoGrande.url, stock: 18, sku: "MGC-AUT-GRD-AM" }],
    sizes: [{ label: "Única" }],
    popularity: 88,
    isNew: true,
  },
  {
    slug: "guarda-chuva-mini-automatico-capsula",
    name: "Mini Automático con Estuche Cápsula",
    tagline: "Ultraligero, cabe en el bolsillo del bolso",
    description:
      "Miniparaguas plegable en cinco secciones con botón de apertura y cierre, protección UV y estuche cápsula rígido que mantiene el bolso seco.",
    highlights: ["Estuche cápsula", "Botón de apertura y cierre", "Ultraligero", "Protección UV"],
    categories: ["automaticos", "compactos", "femininos", "protecao-uv"],
    audience: ["feminino", "unissex"],
    features: ["automatico", "compacto", "protecao-uv"],
    price: 19.90,
    images: [autoMini.url],
    colors: [{ name: "Rosa", swatch: "#f2c4cc", image: autoMini.url, stock: 14, sku: "MGC-AUT-MIN-RS" }],
    sizes: [{ label: "Única" }],
    popularity: 84,
    isNew: true,
  },
  {
    slug: "guarda-chuva-automatico-classico-madeira",
    name: "Automático Clásico Mango J de Madera",
    tagline: "Elegancia con apertura mediante botón",
    description:
      "Paraguas largo de estilo clásico con apertura automática, eje y mango J de madera y tejido negro de secado rápido.",
    highlights: ["Mango J de madera", "Apertura automática", "Tejido de secado rápido", "Estilo formal"],
    categories: ["automaticos", "premium", "masculinos", "tradicionais"],
    audience: ["unissex", "masculino"],
    features: ["automatico", "premium", "tradicional"],
    price: 19.90,
    images: [autoClassico.url],
    colors: [{ name: "Negro", swatch: "#1f1f22", image: autoClassico.url, stock: 10, sku: "MGC-AUT-CLS-PT" }],
    sizes: [{ label: "Única" }],
    popularity: 76,
    isNew: true,
  },
];

const CATEGORY_URLS: Record<string, string> = {
 "com-cortina": "con-cortina", tradicionais: "tradicionales", transparentes: "transparentes", infantis: "infantiles", femininos: "mujer", masculinos: "hombre", automaticos: "automaticos", compactos: "compactos", invertidos: "invertidos", "resistentes-ao-vento": "resistentes-al-viento", "protecao-uv": "proteccion-uv", premium: "premium", acessorios: "accesorios"
};
const PRODUCT_URLS: Record<string, string> = {
 "guarda-chuva-cortina-princesa-rosa": "paraguas-cortina-princesa-rosa",
 "guarda-chuva-cortina-lotus-verde": "paraguas-cortina-loto-verde",
 "guarda-chuva-cortina-coroa-azul": "paraguas-cortina-corona-azul",
 "guarda-chuva-cortina-floral-amarelo": "paraguas-cortina-floral-amarillo",
 "guarda-chuva-cortina-urbano-preto": "paraguas-cortina-urbano-negro",
 "guarda-chuva-cortina-frozen": "paraguas-cortina-frozen",
 "capa-guarda-chuva-infantil-aranha": "paraguas-infantil-cortina-arana",
 "capa-guarda-chuva-infantil-laco-rosa": "paraguas-infantil-cortina-lazo-rosa",
 "guarda-chuva-classico-cabo-madeira": "paraguas-clasico-mango-madera",
 "guarda-chuva-compacto-automatico": "paraguas-compacto-automatico",
 "guarda-chuva-bubble-transparente": "paraguas-burbuja-transparente",
 "guarda-chuva-infantil-nuvens": "paraguas-infantil-nubes-estrellas",
 "guarda-chuva-invertido-grafite": "paraguas-invertido-grafito",
 "guarda-chuva-compacto-floral-rosa": "paraguas-compacto-floral-rosa",
 "guarda-chuva-premium-vinho": "paraguas-premium-burdeos",
 "guarda-chuva-uv-lilas": "paraguas-automatico-proteccion-uv-lila",
 "guarda-chuva-automatico-cabo-anel": "paraguas-automatico-mango-anilla",
 "guarda-chuva-automatico-grande-fibra": "paraguas-automatico-grande-fibra-vidrio",
 "guarda-chuva-mini-automatico-capsula": "paraguas-mini-automatico-estuche-capsula",
 "guarda-chuva-automatico-classico-madeira": "paraguas-automatico-clasico-madera"
};
export const CATEGORIES: Category[] = ORIGINAL_CATEGORIES.map(c => ({...c, urlSlug: CATEGORY_URLS[c.slug] ?? c.slug}));
export const PRODUCTS: Product[] = ORIGINAL_PRODUCTS.map(p => ({...p, urlSlug: PRODUCT_URLS[p.slug] ?? p.slug}));

export const FEATURE_LABELS: Record<Feature, string> = {
  "com-cortina": "Con cortina",
  tradicional: "Tradicional",
  compacto: "Compacto",
  automatico: "Automático",
  transparente: "Transparente",
  invertido: "Invertido",
  "anti-vento": "Resistente al viento",
  "protecao-uv": "Protección UV",
  premium: "Premium",
};

export const AUDIENCE_LABELS: Record<Audience, string> = {
  feminino: "Mujer",
  masculino: "Hombre",
  infantil: "Infantil",
  unissex: "Adulto / unisex",
};

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug || p.urlSlug === slug);
}

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug || c.urlSlug === slug);
}

export function hasMeasurements(size: SizeOption) {
  return !!size.measurements && Object.values(size.measurements).some(Boolean);
}

export function sizePrice(product: Product, size?: SizeOption) {
  if (product.price === null) return null;
  return Math.round((product.price + (size?.priceDelta ?? 0)) * 100) / 100;
}

export function allColors() {
  return Array.from(new Set(PRODUCTS.flatMap((p) => p.colors.map((c) => c.name)))).sort();
}

export function allSizes() {
  return Array.from(new Set(PRODUCTS.flatMap((p) => p.sizes.map((s) => s.label))));
}

function normalize(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function productSearchText(p: Product) {
  return normalize(
    [
      p.name,
      p.tagline,
      p.description,
      ...p.categories.map((c) => getCategory(c)?.name ?? c),
      ...p.colors.map((c) => c.name),
      ...p.sizes.map((s) => s.label),
      ...p.features.map((f) => FEATURE_LABELS[f]),
      ...p.audience.map((a) => AUDIENCE_LABELS[a]),
    ].join(" "),
  );
}

export type Sort = "relevancia" | "menor-preco" | "maior-preco" | "mais-vendidos" | "novidades";
export type ProductFilters = {
  q?: string | undefined;
  categoria?: string | undefined;
  tipo?: Feature | undefined;
  publico?: Audience | undefined;
  cor?: string | undefined;
  tamanho?: string | undefined;
  preco?: "ate-100" | "100-200" | "acima-200" | undefined;
  ordem?: Sort | undefined;
};

export function filterProducts(list: Product[], f: ProductFilters) {
  let out = list.slice();
  if (f.q) {
    const terms = normalize(f.q).split(/\s+/).filter(Boolean);
    out = out.filter((p) => {
      const text = productSearchText(p);
      return terms.every((t) => text.includes(t));
    });
  }
  if (f.categoria) out = out.filter((p) => p.categories.includes(f.categoria ?? ""));
  if (f.tipo) out = out.filter((p) => p.features.includes(f.tipo as Feature));
  if (f.publico) out = out.filter((p) => p.audience.includes(f.publico as Audience));
  if (f.cor) out = out.filter((p) => p.colors.some((c) => c.name === f.cor));
  if (f.tamanho) out = out.filter((p) => p.sizes.some((s) => s.label === f.tamanho));
  if (f.preco === "ate-100") out = out.filter((p) => p.price !== null && p.price <= 100);
  if (f.preco === "100-200") out = out.filter((p) => p.price !== null && p.price > 100 && p.price <= 200);
  if (f.preco === "acima-200") out = out.filter((p) => p.price !== null && p.price > 200);
  switch (f.ordem) {
    case "menor-preco":
      out.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
      break;
    case "maior-preco":
      out.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
      break;
    case "mais-vendidos":
      out.sort((a, b) => b.popularity - a.popularity);
      break;
    case "novidades":
      out.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.popularity - a.popularity);
      break;
  }
  return out;
}

export function relatedProducts(p: Product, n = 4) {
  return PRODUCTS.filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, score: o.categories.filter((c) => p.categories.includes(c)).length }))
    .sort((a, b) => b.score - a.score || b.o.popularity - a.o.popularity)
    .slice(0, n)
    .map((x) => x.o);
}
