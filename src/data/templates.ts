export type FieldDefinition = {
  key: string;
  label: string;
  placeholder: string;
  type?: "text" | "textarea" | "url";
};

export type SlideTemplate = {
  id: string;
  name: string;
  description: string;
  source: string;
  layout: "cover" | "editorial" | "cards" | "stat" | "quote" | "image" | "divider" | "closing";
  accent: string;
  fields: FieldDefinition[];
};

const commonFields: FieldDefinition[] = [
  { key: "eyebrow", label: "Antetítulo", placeholder: "Una frase breve" },
  { key: "title", label: "Título", placeholder: "Escribí el título" },
  { key: "body", label: "Texto", placeholder: "Desarrollá la idea principal", type: "textarea" },
];

const curatedTemplates: SlideTemplate[] = [
  {
    id: "cover-caudex",
    name: "Portada · Raíces",
    description: "Portada oscura, acento cálido y composición de marca.",
    source: "caudex-anim · Slide01",
    layout: "cover",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Nombre del proyecto" },
      { key: "title", label: "Título", placeholder: "El tema de tu presentación" },
      { key: "body", label: "Bajada", placeholder: "Una frase para abrir", type: "textarea" },
      { key: "imageUrl", label: "Imagen o logo (URL)", placeholder: "https://...", type: "url" },
    ],
  },
  {
    id: "cover-innovation",
    name: "Portada · Panorama",
    description: "Una entrada editorial para temas, tendencias y contexto.",
    source: "innovacion · Slide01",
    layout: "cover",
    accent: "#83e3cf",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Industria · Región · Año" },
      { key: "title", label: "Título", placeholder: "El tema de tu presentación" },
      { key: "body", label: "Bajada", placeholder: "Una frase para abrir", type: "textarea" },
      { key: "imageUrl", label: "Imagen (URL)", placeholder: "https://...", type: "url" },
    ],
  },
  {
    id: "company-intro",
    name: "Presentación · Dos columnas",
    description: "Título y síntesis a un lado, imagen o idea destacada al otro.",
    source: "caudex-anim · Slide02",
    layout: "editorial",
    accent: "#fff1bd",
    fields: [...commonFields, { key: "imageUrl", label: "Imagen (URL)", placeholder: "https://...", type: "url" }],
  },
  {
    id: "chapter",
    name: "Separador de capítulo",
    description: "Una pausa visual para ordenar la narrativa en secciones.",
    source: "caudex-anim · SlideChap1",
    layout: "divider",
    accent: "#fff1bd",
    fields: commonFields,
  },
  {
    id: "market-cards",
    name: "Ideas · Tarjetas",
    description: "Presenta varios puntos clave en bloques fáciles de recorrer.",
    source: "caudex-anim · Slide07",
    layout: "cards",
    accent: "#fff1bd",
    fields: [
      ...commonFields,
      { key: "point1", label: "Punto 1", placeholder: "Primera idea" },
      { key: "point2", label: "Punto 2", placeholder: "Segunda idea" },
      { key: "point3", label: "Punto 3", placeholder: "Tercera idea" },
    ],
  },
  {
    id: "key-stat",
    name: "Dato destacado",
    description: "Un número grande con contexto breve y una conclusión.",
    source: "innovacion · Slide08",
    layout: "stat",
    accent: "#83e3cf",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Un dato sobre..." },
      { key: "title", label: "Título", placeholder: "Qué nos dice este dato" },
      { key: "value", label: "Dato principal", placeholder: "92,8%" },
      { key: "body", label: "Contexto", placeholder: "Explicá el dato", type: "textarea" },
    ],
  },
  {
    id: "growth",
    name: "Crecimiento · Proyección",
    description: "Destaca una cifra o tendencia con espacio para su explicación.",
    source: "innovacion · Slide11",
    layout: "stat",
    accent: "#9bc5ff",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Proyección · Período" },
      { key: "title", label: "Título", placeholder: "La tendencia en una frase" },
      { key: "value", label: "Dato principal", placeholder: "+24%" },
      { key: "body", label: "Contexto", placeholder: "Explicá la proyección", type: "textarea" },
    ],
  },
  {
    id: "image-story",
    name: "Imagen · Relato",
    description: "Una imagen protagonista acompañada por un texto corto.",
    source: "innovacion · Slide13",
    layout: "image",
    accent: "#83e3cf",
    fields: [...commonFields, { key: "imageUrl", label: "Imagen (URL)", placeholder: "https://...", type: "url" }],
  },
  {
    id: "quote",
    name: "Cita · Idea fuerza",
    description: "Una frase central para cerrar un argumento o marcar un tono.",
    source: "caudex · Slide14",
    layout: "quote",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Conclusión" },
      { key: "title", label: "Cita o idea", placeholder: "La frase que querés destacar", type: "textarea" },
      { key: "body", label: "Autor o contexto", placeholder: "Nombre, equipo o fuente" },
    ],
  },
  {
    id: "closing",
    name: "Cierre · Próximo paso",
    description: "Final simple para dejar una conclusión o una invitación.",
    source: "caudex-anim · Slide15",
    layout: "closing",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Gracias" },
      { key: "title", label: "Título", placeholder: "Una última idea" },
      { key: "body", label: "Texto final", placeholder: "Contacto, invitación o despedida", type: "textarea" },
    ],
  },
];

type SlideExample = [file: string, title: string];

const examplesByBranch: Array<{
  branch: string;
  accent: string;
  slides: SlideExample[];
}> = [
  {
    branch: "develop",
    accent: "#fff1bd",
    slides: [
      ["Slide01.astro", "Portada · Raíces"],
      ["Slide02.astro", "¿Quiénes somos?"],
      ["Slide03.astro", "Identidad"],
      ["Slide04.astro", "Nuestros Productos"],
      ["Slide05.astro", "Mercado Objetivo"],
      ["Slide06.astro", "Análisis PEST · Macroentorno"],
      ["Slide07.astro", "5 Fuerzas Competitivas · Porter"],
      ["Slide08.astro", "Cómo nos posicionamos"],
      ["Slide09.astro", "Previsión de Ventas · Kanon"],
      ["Slide10.astro", "Recursos Humanos"],
      ["Slide11.astro", "Propuesta de Valor"],
      ["Slide14.astro", "Conclusión"],
      ["Slide15.astro", "Cierre"],
      ["SlideChap1.astro", "Separador · Identidad y origen"],
      ["SlideChap2.astro", "Separador · Diagnóstico del entorno"],
      ["SlideChap3.astro", "Separador · Estrategia comercial"],
      ["SlideChap4.astro", "Separador · Organización y viabilidad"],
      ["SlideLevitt.astro", "Propuesta de Valor · Modelo Levitt"],
      ["SlideMicroentorno.astro", "Diagnóstico · Microentorno"],
      ["SlideOrganigrama.astro", "Recursos Humanos · Estructura"],
      ["SlideRedes.astro", "Plan Comercial · Promoción"],
      ["_unused/Slide12.astro", "Actores del ecosistema"],
      ["_unused/Slide13.astro", "La ventana de oportunidad"],
      ["_unused/Slide14.astro", "Una propuesta viable y diferenciada"],
    ],
  },
  {
    branch: "presentacion/caudex",
    accent: "#fff1bd",
    slides: [
      ["Slide01.astro", "Portada · Caudex"],
      ["Slide02.astro", "Equipo de desarrolladores"],
      ["Slide03.astro", "Identidad"],
      ["Slide04.astro", "Tres soluciones. Un ecosistema."],
      ["Slide05.astro", "Dos segmentos. Un foco."],
      ["Slide06.astro", "Contexto que nos impulsa"],
      ["Slide07.astro", "El ecosistema competitivo"],
      ["Slide08.astro", "Cómo nos posicionamos"],
      ["Slide09.astro", "Crecimiento proyectado"],
      ["Slide10.astro", "El equipo que ejecuta el plan"],
      ["Slide11.astro", "¿Por qué elegir Caudex?"],
      ["Slide12.astro", "Actores del ecosistema"],
      ["Slide13.astro", "La ventana de oportunidad"],
      ["Slide14.astro", "Una propuesta viable y diferenciada"],
      ["Slide15.astro", "Cierre · Caudex"],
    ],
  },
  {
    branch: "presentacion/caudex-anim",
    accent: "#fff1bd",
    slides: [
      ["Slide01.astro", "Portada · Caudex animada"],
      ["Slide02.astro", "¿Quiénes somos? · Animada"],
      ["Slide03.astro", "Identidad · Animada"],
      ["Slide04.astro", "Nuestros Productos · Animada"],
      ["Slide05.astro", "Mercado Objetivo · Animada"],
      ["Slide06.astro", "Análisis PEST · Animada"],
      ["Slide07.astro", "5 Fuerzas · Animada"],
      ["Slide08.astro", "Cómo nos posicionamos · Animada"],
      ["Slide09.astro", "Previsión de Ventas · Animada"],
      ["Slide10.astro", "Recursos Humanos · Animada"],
      ["Slide11.astro", "Propuesta de Valor · Animada"],
      ["Slide14.astro", "Conclusión · Animada"],
      ["Slide15.astro", "Cierre · Animado"],
      ["SlideChap1.astro", "Separador · Capítulo 1"],
      ["SlideChap2.astro", "Separador · Capítulo 2"],
      ["SlideChap3.astro", "Separador · Capítulo 3"],
      ["SlideChap4.astro", "Separador · Capítulo 4"],
      ["SlideLevitt.astro", "Modelo Levitt · Animado"],
      ["SlideMicroentorno.astro", "Microentorno · Animado"],
      ["SlideOrganigrama.astro", "Organigrama · Animado"],
      ["SlideRedes.astro", "Redes y portfolio · Animado"],
      ["_unused/Slide12.astro", "Actores del ecosistema · Alternativa"],
      ["_unused/Slide13.astro", "Ventana de oportunidad · Alternativa"],
      ["_unused/Slide14.astro", "Propuesta viable · Alternativa"],
    ],
  },
  {
    branch: "presentacion/innovacion",
    accent: "#83e3cf",
    slides: [
      ["Slide01.astro", "Industria del Software en Argentina"],
      ["Slide02.astro", "Panorama Nacional"],
      ["Slide03.astro", "Gigantes Nacionales"],
      ["Slide04.astro", "Líderes Nacionales"],
      ["Slide05.astro", "Hub Tecnológico Local"],
      ["Slide06.astro", "Crecimiento Regional"],
      ["Slide07.astro", "Ecosistema Regional Detallado"],
      ["Slide08.astro", "92.8%"],
      ["Slide09.astro", "Diferencias Operativas"],
      ["Slide10.astro", "Ventajas y Arraigo Local"],
      ["Slide11.astro", "Crecimiento Sostenido"],
      ["Slide12.astro", "Perfiles Demandados"],
      ["Slide13.astro", "Trabajo sin Fronteras"],
      ["Slide14.astro", "Valor Estratégico"],
      ["Slide15.astro", "Retención de Talento"],
      ["Slide16.astro", "Cierre · Innovación"],
      ["Slide17.astro", "Cierre · END OF TRANSMISSION"],
    ],
  },
];

const fieldsForLayout = (layout: SlideTemplate["layout"]): FieldDefinition[] => {
  if (layout === "cover") {
    return [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Nombre del proyecto" },
      { key: "title", label: "Título", placeholder: "El tema de tu presentación" },
      { key: "body", label: "Bajada", placeholder: "Una frase para abrir", type: "textarea" },
      { key: "imageUrl", label: "Imagen (URL)", placeholder: "https://...", type: "url" },
    ];
  }
  if (layout === "cards") {
    return [
      ...commonFields,
      { key: "point1", label: "Punto 1", placeholder: "Primera idea" },
      { key: "point2", label: "Punto 2", placeholder: "Segunda idea" },
      { key: "point3", label: "Punto 3", placeholder: "Tercera idea" },
    ];
  }
  if (layout === "stat") {
    return [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Dato · Período" },
      { key: "title", label: "Título", placeholder: "Qué nos dice este dato" },
      { key: "value", label: "Dato principal", placeholder: "92,8%" },
      { key: "body", label: "Contexto", placeholder: "Explicá el dato", type: "textarea" },
    ];
  }
  if (layout === "quote") {
    return [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Idea clave" },
      { key: "title", label: "Cita o idea", placeholder: "La frase que querés destacar", type: "textarea" },
      { key: "body", label: "Autor o contexto", placeholder: "Nombre, equipo o fuente" },
    ];
  }
  if (layout === "image" || layout === "editorial") {
    return [
      ...commonFields,
      { key: "imageUrl", label: "Imagen (URL)", placeholder: "https://...", type: "url" },
    ];
  }
  return commonFields;
};

const layoutForExample = (file: string, title: string): SlideTemplate["layout"] => {
  if (file.startsWith("SlideChap")) return "divider";
  if (file === "Slide01.astro") return "cover";
  if (file === "Slide15.astro" || file === "Slide16.astro" || file === "Slide17.astro") return "closing";

  const text = `${file} ${title}`.toLocaleLowerCase();
  if (/92\.8|crecimiento|proyecci|previsi[oó]n de ventas/.test(text)) return "stat";
  if (/ecosistema|mercado|fuerzas|porter|pest|organigrama|recursos humanos|productos|actores|segmentos/.test(text)) {
    return "cards";
  }
  if (/ventana|trabajo sin fronteras|panorama|hub tecnol[oó]gico|gigantes|l[ií]deres nacionales/.test(text)) {
    return "image";
  }
  if (/conclusi[oó]n|propuesta viable|valor estrat[eé]gico|por qu[eé] elegir/.test(text)) return "quote";
  return "editorial";
};

const referenceTemplates = examplesByBranch.flatMap(({ branch, accent, slides }) =>
  slides.map(([file, title]) => {
    const layout = layoutForExample(file, title);
    return {
      id: `example-${branch.replaceAll("/", "-")}-${file.replaceAll("/", "-").replace(".astro", "")}`,
      name: title,
      description: `Ejemplo de diapositiva editable, adaptado de ${file}.`,
      source: `${branch} · ${file}`,
      layout,
      accent,
      fields: fieldsForLayout(layout),
    };
  }),
);

export const slideTemplates: SlideTemplate[] = [...curatedTemplates, ...referenceTemplates];
