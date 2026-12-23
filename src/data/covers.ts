// Pool de portadas temáticas (Unsplash, servidas como WebP por su CDN).
// El pool usa las claves de la taxonomía antigua; `poolKeyForCategory`
// traduce la categoría nueva a la clave del pool para elegir la imagen.

export const COVER_OVERRIDES: Record<string, string> = {
  "El nuevo iPhone plegable: qué esperamos y qué no": "1592286927505-1def25115558",
};

const IMAGE_POOL: Record<string, string[]> = {
  "inteligencia-artificial": [
    "1677442136019-21780ecad995",
    "1620712943543-bcc4688e7485",
    "1531746790731-6c087fecd65a",
    "1555255707-c07966088b7b",
    "1516110833967-0b5716ca1387",
    "1485827404703-89b55fcc595e",
  ],
  ciberseguridad: [
    "1550751827-4bd374c3f58b",
    "1563986768609-322da13575f3",
    "1526374965328-7f61d4dc18c5",
    "1614064641938-3bbee52942c7",
    "1544197150-b99a580bb7a8",
    "1510511459019-5dda7724fd87",
  ],
  desarrollo: [
    "1461749280684-dccba630e2f6",
    "1555066931-4365d14bab8c",
    "1517694712202-14dd9538aa97",
    "1587620962725-abab7fe55159",
    "1607799279861-4dd421887fb3",
    "1542831371-29b0f74f9713",
  ],
  hardware: [
    "1591488320449-011701bb6704",
    "1587202372775-e229f172b9d7",
    "1518770660439-4636190af475",
    "1591799264318-7e6ef8ddb7ea",
    "1555617981-dac3880eac6e",
    "1526925539332-aa3b66e35444",
  ],
  gadgets: [
    "1512446816042-444d641267d4",
    "1523275335684-37898b6baf30",
    "1583394838336-acd977736f90",
    "1592434134753-a70baf7979d5",
    "1585386959984-a4155224a1ad",
    "1544866092-1935c5ef2a8f",
  ],
  cloud: [
    "1451187580459-43490279c0fa",
    "1544197150-b99a580bb7a8",
    "1518432031352-d6fc5c10da5a",
    "1558494949-ef010cbdcc31",
    "1573164713714-d95e436ab8d6",
    "1591808216268-ce0b82787efe",
  ],
  blockchain: [
    "1621761191319-c6fb62004040",
    "1518544801976-3e159e50e5bb",
    "1620321023374-d1a68fbc720d",
    "1639762681485-074b7f938ba0",
    "1516245834210-c4c142787335",
    "1622790698286-eaeba03d84d1",
  ],
  "ciencia-futuro": [
    "1446776653964-20c1d3a81b06",
    "1451187580459-43490279c0fa",
    "1462331940025-496dfbfc7564",
    "1532187863486-abf9dbad1b69",
    "1614935151651-0bea6508db6b",
    "1543722530-d2c3201371e7",
  ],
};

export function poolKeyForCategory(categorySlug: string): string {
  switch (categorySlug) {
    case "programacion":
    case "informatica-basica":
    case "profesiones-tech":
      return "desarrollo";
    case "redes-y-servidores":
      return "cloud";
    case "tecnologia-emergente":
      return "ciencia-futuro";
    case "vida-digital":
      return "gadgets";
    default:
      return categorySlug;
  }
}

export function coverFor(coverOverride: string | undefined, poolKey: string, seedText: string): string {
  if (coverOverride) return coverOverride;
  const explicit = COVER_OVERRIDES[seedText];
  const id = explicit ?? (() => {
    const pool = IMAGE_POOL[poolKey] ?? IMAGE_POOL.desarrollo;
    let h = 0;
    for (let i = 0; i < seedText.length; i++) h = (h * 31 + seedText.charCodeAt(i)) >>> 0;
    return pool[h % pool.length];
  })();
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&h=675&q=70&fm=webp`;
}
