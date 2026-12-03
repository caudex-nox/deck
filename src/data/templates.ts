export type FieldDefinition = {
  key: string;
  label: string;
  placeholder: string;
  type?: "text" | "textarea" | "url" | "number";
  min?: number;
  max?: number;
};

export type SlideTemplate = {
  id: string;
  name: string;
  description: string;
  source: string;
  layout: "cover" | "editorial" | "cards" | "stat" | "quote" | "image" | "divider" | "closing";
  variant?:
    | "caudex-cover"
    | "innovation-cover"
    | "caudex-chapter"
    | "caudex-closing"
    | "innovation-stat"
    | "caudex-intro"
    | "innovation-company-pair"
    | "innovation-compare"
    | "caudex-porter"
    | "innovation-leaders-table"
    | "innovation-local-hub"
    | "innovation-benefits"
    | "caudex-identity"
    | "caudex-products"
    | "caudex-market-segments"
    | "caudex-pest"
    | "caudex-levitt"
    | "caudex-microenvironment"
    | "caudex-org-chart"
    | "caudex-digital-presence";
  accent: string;
  fields: FieldDefinition[];
};

const commonFields: FieldDefinition[] = [
  { key: "eyebrow", label: "Antetítulo", placeholder: "Una frase breve" },
  { key: "title", label: "Título", placeholder: "Escribí el título" },
  { key: "body", label: "Texto", placeholder: "Desarrollá la idea principal", type: "textarea" },
];

const templateDefinitions: SlideTemplate[] = [
  {
    id: "cover-caudex",
    name: "Portada · Raíces",
    description: "Portada oscura, acento cálido y composición de marca.",
    source: "caudex-anim · Slide01",
    layout: "cover",
    variant: "caudex-cover",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Nombre del proyecto" },
      { key: "title", label: "Título", placeholder: "El tema de tu presentación" },
      { key: "body", label: "Bajada", placeholder: "Una frase para abrir", type: "textarea" },
      { key: "imageUrl", label: "Imagen decorativa (URL)", placeholder: "https://...", type: "url" },
      { key: "tag1", label: "Etiqueta 1", placeholder: "Primera palabra clave" },
      { key: "tag2", label: "Etiqueta 2", placeholder: "Segunda palabra clave" },
      { key: "tag3", label: "Etiqueta 3", placeholder: "Tercera palabra clave" },
    ],
  },
  {
    id: "cover-innovation",
    name: "Portada · Panorama",
    description: "Una entrada editorial para temas, tendencias y contexto.",
    source: "innovacion · Slide01",
    layout: "cover",
    variant: "innovation-cover",
    accent: "#83e3cf",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Industria · Región · Año" },
      { key: "title", label: "Título", placeholder: "El tema de tu presentación" },
      { key: "body", label: "Bajada", placeholder: "Una frase para abrir", type: "textarea" },
      { key: "imageUrl", label: "Imagen de fondo (URL)", placeholder: "https://...", type: "url" },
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
    id: "caudex-team-intro",
    name: "Presentación · Equipo y valores",
    description: "Presentación en dos columnas con una idea principal y cuatro valores.",
    source: "caudex-anim · Slide02",
    layout: "editorial",
    variant: "caudex-intro",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "¿Quiénes somos?" },
      { key: "title", label: "Título", placeholder: "Equipo de especialistas" },
      { key: "body", label: "Descripción", placeholder: "Presentá al equipo o la organización", type: "textarea" },
      { key: "footer", label: "Frase destacada", placeholder: "Metodología · Valores · Principios" },
      { key: "point1", label: "Valor 1 · Título", placeholder: "Aprendizaje empírico" },
      { key: "body1", label: "Valor 1 · Descripción", placeholder: "Una breve explicación", type: "textarea" },
      { key: "point2", label: "Valor 2 · Título", placeholder: "Calidad técnica" },
      { key: "body2", label: "Valor 2 · Descripción", placeholder: "Una breve explicación", type: "textarea" },
      { key: "point3", label: "Valor 3 · Título", placeholder: "Adaptabilidad" },
      { key: "body3", label: "Valor 3 · Descripción", placeholder: "Una breve explicación", type: "textarea" },
      { key: "point4", label: "Valor 4 · Título", placeholder: "Mejora continua" },
      { key: "body4", label: "Valor 4 · Descripción", placeholder: "Una breve explicación", type: "textarea" },
    ],
  },
  {
    id: "caudex-identity",
    name: "Identidad · Misión y visión",
    description: "Dos paneles paralelos para propósito, visión y tecnologías.",
    source: "presentacion/caudex · Slide03",
    layout: "cards",
    variant: "caudex-identity",
    accent: "#fff1bd",
    fields: [
      { key: "mission", label: "Misión", placeholder: "Diseñar y desarrollar soluciones de software innovadoras que resuelvan problemáticas reales, transformando necesidades concretas en herramientas de alto valor.", type: "textarea" },
      { key: "vision", label: "Visión", placeholder: "Consolidarnos como empresa referente en software argentino, aliados estratégicos en la transformación digital de PyMEs y organizaciones locales.", type: "textarea" },
      { key: "stack", label: "Tecnologías (separadas por coma)", placeholder: "React, Node.js, Astro, PostgreSQL, Prisma, TypeScript, C/C++" },
    ],
  },
  {
    id: "caudex-products",
    name: "Productos · Tres soluciones",
    description: "Tres productos con dominio o imagen, descripción y especialidad.",
    source: "presentacion/caudex · Slide04",
    layout: "cards",
    variant: "caudex-products",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Nuestros Productos" },
      { key: "title", label: "Título", placeholder: "Tres soluciones. Un ecosistema." },
      { key: "point1", label: "Producto 1", placeholder: "Kanon" },
      { key: "site1", label: "Sitio 1", placeholder: "kanon.app" },
      { key: "body1", label: "Descripción 1", placeholder: "Control de inventario y activos para instituciones educativas", type: "textarea" },
      { key: "tag1", label: "Especialidad 1", placeholder: "Colegios · ETP · Stock" },
      { key: "image1", label: "Logotipo 1 (URL)", placeholder: "https://...", type: "url" },
      { key: "point2", label: "Producto 2", placeholder: "Orestes" },
      { key: "site2", label: "Sitio 2", placeholder: "orestes.app" },
      { key: "body2", label: "Descripción 2", placeholder: "Plataforma fullstack de gestión de datos para PyMEs", type: "textarea" },
      { key: "tag2", label: "Especialidad 2", placeholder: "React · PostgreSQL" },
      { key: "image2", label: "Logotipo 2 (URL)", placeholder: "https://...", type: "url" },
      { key: "point3", label: "Producto 3", placeholder: "Deck" },
      { key: "site3", label: "Sitio 3", placeholder: "deck.app" },
      { key: "body3", label: "Descripción 3", placeholder: "Presentaciones dinámicas y modulares para comunicación técnica", type: "textarea" },
      { key: "tag3", label: "Especialidad 3", placeholder: "Astro · Reveal.js" },
      { key: "image3", label: "Logotipo 3 (URL)", placeholder: "https://...", type: "url" },
      { key: "footer", label: "Nota final", placeholder: "Arquitecturas modernas y sin licencias extranjeras" },
    ],
  },
  {
    id: "caudex-market-segments",
    name: "Mercado · Dos segmentos",
    description: "Dos segmentos objetivo con producto, necesidad y cifra destacada.",
    source: "develop · Slide05",
    layout: "cards",
    variant: "caudex-market-segments",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Mercado Objetivo" },
      { key: "title", label: "Título", placeholder: "Dos segmentos. Un foco." },
      { key: "body", label: "Introducción", placeholder: "Soluciones específicas adaptadas a cada nicho.", type: "textarea" },
      { key: "value", label: "Dato destacado", placeholder: "167" },
      { key: "statLabel", label: "Descripción del dato", placeholder: "escuelas técnicas en Santa Fe" },
      { key: "source", label: "Fuente del dato", placeholder: "Consumo aparente · INDEC + Ministerio de Educación" },
      { key: "segment1", label: "Nombre del segmento 1", placeholder: "Instituciones Educativas" },
      { key: "tag1", label: "Producto 1", placeholder: "KANON" },
      { key: "body1", label: "Descripción del segmento 1", placeholder: "Secundarias técnicas, institutos ETP y centros de formación profesional.", type: "textarea" },
      { key: "segment2", label: "Nombre del segmento 2", placeholder: "PyMEs y Profesionales" },
      { key: "tag2", label: "Producto 2", placeholder: "ORESTES" },
      { key: "body2", label: "Descripción del segmento 2", placeholder: "Micro y pequeñas empresas que necesitan gestión de datos sin licencias en USD.", type: "textarea" },
      { key: "footer", label: "Propuesta común", placeholder: "Precios en pesos · SaaS · Sin instalación local" },
    ],
  },
  {
    id: "caudex-pest",
    name: "Análisis · PEST",
    description: "Cuatro factores del macroentorno con impacto y explicación.",
    source: "presentacion/caudex · Slide06",
    layout: "cards",
    variant: "caudex-pest",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Análisis PEST · Macroentorno" },
      { key: "title", label: "Título", placeholder: "Contexto que nos impulsa" },
      { key: "point1", label: "Factor 1", placeholder: "Tecnológica" },
      { key: "value1", label: "Impacto 1", placeholder: "Impacto muy alto" },
      { key: "body1", label: "Descripción 1", placeholder: "IA, frameworks modernos y economía del conocimiento aceleran la demanda de software de calidad.", type: "textarea" },
      { key: "point2", label: "Factor 2", placeholder: "Económica" },
      { key: "value2", label: "Impacto 2", placeholder: "Impacto alto" },
      { key: "body2", label: "Descripción 2", placeholder: "Volatilidad cambiaria encarece licencias extranjeras; oportunidad para desarrollo local en pesos.", type: "textarea" },
      { key: "point3", label: "Factor 3", placeholder: "Cultural" },
      { key: "value3", label: "Impacto 3", placeholder: "Impacto alto" },
      { key: "body3", label: "Descripción 3", placeholder: "79% del sector IT opera en modalidad remota. Digitalización masiva en consumo y educación.", type: "textarea" },
      { key: "point4", label: "Factor 4", placeholder: "Legal" },
      { key: "value4", label: "Impacto 4", placeholder: "Impacto medio" },
      { key: "body4", label: "Descripción 4", placeholder: "Ley 25.326 de datos personales. Homologación hacia estándares RGPD europeos en curso.", type: "textarea" },
    ],
  },
  {
    id: "caudex-levitt",
    name: "Propuesta de valor · Modelo Levitt",
    description: "Cuatro niveles concéntricos junto a sus beneficios principales.",
    source: "develop · SlideLevitt",
    layout: "cards",
    variant: "caudex-levitt",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Propuesta de Valor · Modelo Levitt" },
      { key: "title", label: "Título", placeholder: "Niveles del producto" },
      { key: "point1", label: "Nivel 1 · Nombre", placeholder: "Producto genérico" },
      { key: "body1", label: "Nivel 1 · Beneficio", placeholder: "Gestionar y visualizar datos." },
      { key: "point2", label: "Nivel 2 · Nombre", placeholder: "Producto esperado" },
      { key: "body2", label: "Nivel 2 · Beneficio", placeholder: "UI clara · PostgreSQL · 24/7" },
      { key: "point3", label: "Nivel 3 · Nombre", placeholder: "Producto aumentado" },
      { key: "body3", label: "Nivel 3 · Beneficio", placeholder: "Pesos · modular · soporte directo" },
      { key: "point4", label: "Nivel 4 · Nombre", placeholder: "Producto potencial" },
      { key: "body4", label: "Nivel 4 · Beneficio", placeholder: "Automatización · analítica · IA" },
    ],
  },
  {
    id: "caudex-microenvironment",
    name: "Diagnóstico · Microentorno",
    description: "Cuatro actores inmediatos con un resumen de su impacto.",
    source: "develop · SlideMicroentorno",
    layout: "cards",
    variant: "caudex-microenvironment",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Diagnóstico · Microentorno" },
      { key: "title", label: "Título", placeholder: "El entorno inmediato" },
      { key: "point1", label: "Actor 1", placeholder: "Competidores" },
      { key: "body1", label: "Descripción 1", placeholder: "Agencias, software factories y freelancers.", type: "textarea" },
      { key: "point2", label: "Actor 2", placeholder: "Intermediarios" },
      { key: "body2", label: "Descripción 2", placeholder: "Mercado Pago, cloud y pilotos institucionales.", type: "textarea" },
      { key: "point3", label: "Actor 3", placeholder: "Terceros" },
      { key: "body3", label: "Descripción 3", placeholder: "Sysarmy, CESSI, CAME y comunidad IT.", type: "textarea" },
      { key: "point4", label: "Actor 4", placeholder: "Instituciones" },
      { key: "body4", label: "Descripción 4", placeholder: "Regulación, datos y condiciones del sector.", type: "textarea" },
      { key: "footer", label: "Conclusión", placeholder: "Actores que condicionan y potencian la operación" },
    ],
  },
  {
    id: "caudex-org-chart",
    name: "Recursos humanos · Organigrama",
    description: "Dirección general conectada con siete áreas funcionales.",
    source: "develop · SlideOrganigrama",
    layout: "cards",
    variant: "caudex-org-chart",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Recursos Humanos · Estructura" },
      { key: "title", label: "Título", placeholder: "Organigrama funcional" },
      { key: "rootLabel", label: "Rótulo de dirección", placeholder: "Dirección General" },
      { key: "rootName", label: "Dirección", placeholder: "Mesa Co-Fundadora" },
      { key: "point1", label: "Área 1", placeholder: "Ingeniería" },
      { key: "body1", label: "Función 1", placeholder: "Desarrollo y QA" },
      { key: "point2", label: "Área 2", placeholder: "Producto · PMO" },
      { key: "body2", label: "Función 2", placeholder: "Visión y proyectos" },
      { key: "point3", label: "Área 3", placeholder: "DevOps" },
      { key: "body3", label: "Función 3", placeholder: "Cloud y seguridad" },
      { key: "point4", label: "Área 4", placeholder: "Ventas" },
      { key: "body4", label: "Función 4", placeholder: "Clientes B2B" },
      { key: "point5", label: "Área 5", placeholder: "Marketing" },
      { key: "body5", label: "Función 5", placeholder: "Marca y comunidad" },
      { key: "point6", label: "Área 6", placeholder: "Administración" },
      { key: "body6", label: "Función 6", placeholder: "Finanzas y legal" },
      { key: "point7", label: "Área 7", placeholder: "RR. HH." },
      { key: "body7", label: "Función 7", placeholder: "Talento y cultura" },
      { key: "footer", label: "Nota", placeholder: "Convenio IT · remoto/híbrido · talento local" },
    ],
  },
  {
    id: "caudex-digital-presence",
    name: "Plan comercial · Presencia digital",
    description: "Cuatro canales con imágenes, etiquetas y objetivo.",
    source: "develop · SlideRedes",
    layout: "cards",
    variant: "caudex-digital-presence",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Plan Comercial · Promoción" },
      { key: "title", label: "Título", placeholder: "Presencia digital activa" },
      { key: "point1", label: "Canal 1", placeholder: "GitHub" },
      { key: "image1", label: "Imagen 1 (URL)", placeholder: "https://...", type: "url" },
      { key: "body1", label: "Objetivo 1", placeholder: "Código abierto" },
      { key: "point2", label: "Canal 2", placeholder: "Instagram" },
      { key: "image2", label: "Imagen 2 (URL)", placeholder: "https://...", type: "url" },
      { key: "body2", label: "Objetivo 2", placeholder: "Comunidad" },
      { key: "point3", label: "Canal 3", placeholder: "LinkedIn" },
      { key: "image3", label: "Imagen 3 (URL)", placeholder: "https://...", type: "url" },
      { key: "body3", label: "Objetivo 3", placeholder: "Red profesional" },
      { key: "point4", label: "Canal 4", placeholder: "Portfolio" },
      { key: "image4", label: "Imagen 4 (URL)", placeholder: "https://...", type: "url" },
      { key: "body4", label: "Objetivo 4", placeholder: "Portfolio" },
      { key: "footer", label: "Estrategia", placeholder: "Venta directa · demo · piloto 30 días" },
    ],
  },
  {
    id: "chapter",
    name: "Separador de capítulo",
    description: "Una pausa visual para ordenar la narrativa en secciones.",
    source: "caudex-anim · SlideChap1",
    layout: "divider",
    variant: "caudex-chapter",
    accent: "#fff1bd",
    fields: [
      { key: "chapterNumber", label: "Número de capítulo", placeholder: "01" },
      { key: "eyebrow", label: "Etiqueta", placeholder: "CAPÍTULO 1" },
      { key: "title", label: "Título", placeholder: "Nombre de la sección" },
      { key: "body", label: "Bajada", placeholder: "Una frase para introducir la sección", type: "textarea" },
    ],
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
    id: "innovation-company-pair",
    name: "Comparativa · Empresas destacadas",
    description: "Dos tarjetas con imagen, dato principal y áreas de especialidad.",
    source: "innovacion · Slide03",
    layout: "cards",
    variant: "innovation-company-pair",
    accent: "#83e3cf",
    fields: [
      { key: "title", label: "Título", placeholder: "Empresas destacadas" },
      { key: "point1", label: "Empresa 1", placeholder: "Empresa A" },
      { key: "value1", label: "Dato principal 1", placeholder: "+30.000" },
      { key: "body1", label: "Descriptor 1", placeholder: "Colaboradores globales" },
      { key: "tag1", label: "Especialidad 1", placeholder: "Inteligencia Artificial" },
      { key: "tag2", label: "Especialidad 2", placeholder: "Transformación Digital" },
      { key: "image1", label: "Imagen 1 (URL)", placeholder: "https://...", type: "url" },
      { key: "point2", label: "Empresa 2", placeholder: "Empresa B" },
      { key: "value2", label: "Dato principal 2", placeholder: "+80.000" },
      { key: "body2", label: "Descriptor 2", placeholder: "Colaboradores regionales" },
      { key: "tag3", label: "Especialidad 3", placeholder: "E-commerce & Fintech" },
      { key: "tag4", label: "Especialidad 4", placeholder: "Logística & Cloud" },
      { key: "image2", label: "Imagen 2 (URL)", placeholder: "https://...", type: "url" },
    ],
  },
  {
    id: "innovation-operational-models",
    name: "Comparativa · Dos modelos",
    description: "Contrasta dos enfoques y sus características principales.",
    source: "innovacion · Slide09",
    layout: "cards",
    variant: "innovation-compare",
    accent: "#83e3cf",
    fields: [
      { key: "eyebrow", label: "Etiqueta superior", placeholder: "OPERATIONAL_MODELS" },
      { key: "title", label: "Título", placeholder: "Diferencias operativas" },
      { key: "point1", label: "Columna 1 · Rótulo", placeholder: "Gigantes del sector" },
      { key: "value1", label: "Columna 1 · Título", placeholder: "Productos & SaaS" },
      { key: "body1", label: "Columna 1 · Idea 1", placeholder: "Licenciamiento SaaS" },
      { key: "tag1", label: "Columna 1 · Idea 2", placeholder: "Integraciones masivas" },
      { key: "tag2", label: "Columna 1 · Idea 3", placeholder: "Metodologías rígidas" },
      { key: "point2", label: "Columna 2 · Rótulo", placeholder: "Motor PyME" },
      { key: "value2", label: "Columna 2 · Título", placeholder: "Fábricas & Servicios" },
      { key: "body2", label: "Columna 2 · Idea 1", placeholder: "Software a medida" },
      { key: "tag3", label: "Columna 2 · Idea 2", placeholder: "Consultoría de cercanía" },
      { key: "tag4", label: "Columna 2 · Idea 3", placeholder: "Staff augmentation" },
    ],
  },
  {
    id: "innovation-leaders-table",
    name: "Tabla · Líderes nacionales",
    description: "Tabla comparativa de empresas, servicios, mercados y tecnologías.",
    source: "innovacion · Slide04",
    layout: "cards",
    variant: "innovation-leaders-table",
    accent: "#83e3cf",
    fields: [
      { key: "title", label: "Título", placeholder: "Líderes Nacionales" },
      { key: "eyebrow", label: "Rótulo superior", placeholder: "MARKET_OVERVIEW" },
      ...[
        ["Globant", "Servicios IT", "Desarrollo a medida, Consultoría", "Global", "> 30k", "IA, Cloud, Ciberseguridad"],
        ["Mercado Libre", "Producto / Plataforma", "E-commerce, Fintech", "LATAM", "> 80k", "Big Data, Cloud, IA"],
        ["Accenture", "Consultoría Global", "Estrategia, Digital, Operaciones", "Global", "> 15k (Arg)", "SAP, Salesforce, Cloud"],
        ["Baufest", "Servicios IT", "Desarrollo, Innovación", "Regional / Global", "> 900", "Java, .NET, Cloud"],
        ["Santex", "Software Factory", "Web, Mobile, IA", "Global", "> 700", "React, Node, IA"],
        ["Endava", "Servicios IT", "Ingeniería, Pagos, Media", "Global", "> 1k (Arg)", "Arquitectura, Cloud, Agile"],
      ].flatMap((row, rowIndex) =>
        row.map((value, columnIndex) => ({
          key: `cell${rowIndex + 1}_${columnIndex + 1}`,
          label: `Fila ${rowIndex + 1} · ${["Empresa", "Tipo", "Servicios", "Mercado", "Empleados", "Tecnologías"][columnIndex]}`,
          placeholder: value,
        })),
      ),
    ],
  },
  {
    id: "innovation-local-hub",
    name: "Ecosistema · Hub local",
    description: "Métricas, empresas del sector y una imagen de ubicación.",
    source: "innovacion · Slide05",
    layout: "image",
    variant: "innovation-local-hub",
    accent: "#83e3cf",
    fields: [
      { key: "title", label: "Título", placeholder: "Hub Tecnológico Local" },
      { key: "subtitle", label: "Subtítulo", placeholder: "Cluster TIC Santa Fe" },
      { key: "value1", label: "Métrica 1", placeholder: "> 30" },
      { key: "label1", label: "Etiqueta 1", placeholder: "Empresas" },
      { key: "value2", label: "Métrica 2", placeholder: "> 800" },
      { key: "label2", label: "Etiqueta 2", placeholder: "Puestos de Trabajo" },
      { key: "body", label: "Descripción", placeholder: "Ecosistema colaborativo enfocado en la innovación y exportación regional.", type: "textarea" },
      { key: "point1", label: "Organización 1", placeholder: "i2T SA" },
      { key: "body1", label: "Descripción 1", placeholder: "Transformación digital." },
      { key: "point2", label: "Organización 2", placeholder: "Crombie" },
      { key: "body2", label: "Descripción 2", placeholder: "Software internacional." },
      { key: "point3", label: "Organización 3", placeholder: "Folder IT" },
      { key: "body3", label: "Descripción 3", placeholder: "Consultoría y desarrollo." },
      { key: "point4", label: "Organización 4", placeholder: "Serfe" },
      { key: "body4", label: "Descripción 4", placeholder: "Desarrollo web a medida." },
      { key: "imageUrl", label: "Mapa o imagen (URL)", placeholder: "https://...", type: "url" },
      { key: "location", label: "Etiqueta de ubicación", placeholder: "SANTA_FE_CORE" },
    ],
  },
  {
    id: "innovation-benefits",
    name: "Ventajas · Tres pilares",
    description: "Tres beneficios en tarjetas numeradas con título e introducción.",
    source: "innovacion · Slide10",
    layout: "cards",
    variant: "innovation-benefits",
    accent: "#83e3cf",
    fields: [
      { key: "title", label: "Título", placeholder: "Ventajas y Arraigo Local" },
      { key: "eyebrow", label: "Rótulo superior", placeholder: "PYME_BENEFITS" },
      { key: "point1", label: "Pilar 1 · Título", placeholder: "Trato Cercano" },
      { key: "body1", label: "Pilar 1 · Descripción", placeholder: "Relación directa y personalizada de confianza.", type: "textarea" },
      { key: "point2", label: "Pilar 2 · Título", placeholder: "Procesos Ágiles" },
      { key: "body2", label: "Pilar 2 · Descripción", placeholder: "Estructuras planas para una rápida adaptabilidad.", type: "textarea" },
      { key: "point3", label: "Pilar 3 · Título", placeholder: "Desarrollo Federal" },
      { key: "body3", label: "Pilar 3 · Descripción", placeholder: "Generación de empleo técnico sin migración provincial.", type: "textarea" },
    ],
  },
  {
    id: "caudex-porter",
    name: "Análisis · Cinco fuerzas",
    description: "Cinco fuerzas con indicador de intensidad y valoración.",
    source: "caudex-anim · Slide07",
    layout: "cards",
    variant: "caudex-porter",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "5 Fuerzas Competitivas · Porter" },
      { key: "title", label: "Título", placeholder: "El ecosistema competitivo" },
      { key: "point1", label: "Fuerza 1", placeholder: "Rivalidad existente" },
      { key: "value1", label: "Intensidad 1 (%)", placeholder: "65", type: "number", min: 0, max: 100 },
      { key: "body1", label: "Valoración 1", placeholder: "Media-alta" },
      { key: "point2", label: "Fuerza 2", placeholder: "Nuevos entrantes" },
      { key: "value2", label: "Intensidad 2 (%)", placeholder: "80", type: "number", min: 0, max: 100 },
      { key: "body2", label: "Valoración 2", placeholder: "Alta" },
      { key: "point3", label: "Fuerza 3", placeholder: "Poder de clientes" },
      { key: "value3", label: "Intensidad 3 (%)", placeholder: "60", type: "number", min: 0, max: 100 },
      { key: "body3", label: "Valoración 3", placeholder: "Medio-alto" },
      { key: "point4", label: "Fuerza 4", placeholder: "Poder de proveedores" },
      { key: "value4", label: "Intensidad 4 (%)", placeholder: "20", type: "number", min: 0, max: 100 },
      { key: "body4", label: "Valoración 4", placeholder: "Bajo" },
      { key: "point5", label: "Fuerza 5", placeholder: "Productos sustitutos" },
      { key: "value5", label: "Intensidad 5 (%)", placeholder: "82", type: "number", min: 0, max: 100 },
      { key: "body5", label: "Valoración 5", placeholder: "Alta" },
      { key: "body", label: "Nota final", placeholder: "Una conclusión breve", type: "textarea" },
    ],
  },
  {
    id: "key-stat",
    name: "Dato destacado",
    description: "Un número grande con contexto breve y una conclusión.",
    source: "innovacion · Slide08",
    layout: "stat",
    variant: "innovation-stat",
    accent: "#83e3cf",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Un dato sobre..." },
      { key: "title", label: "Título", placeholder: "Qué nos dice este dato" },
      { key: "value", label: "Dato principal", placeholder: "92,8%" },
      { key: "body", label: "Contexto", placeholder: "Explicá el dato", type: "textarea" },
      { key: "point1", label: "Idea relacionada 1", placeholder: "Un dato complementario" },
      { key: "point2", label: "Idea relacionada 2", placeholder: "Otro dato complementario" },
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
    variant: "caudex-closing",
    accent: "#fff1bd",
    fields: [
      { key: "eyebrow", label: "Antetítulo", placeholder: "Gracias" },
      { key: "title", label: "Título", placeholder: "Una última idea" },
      { key: "body", label: "Texto final", placeholder: "Contacto, invitación o despedida", type: "textarea" },
      { key: "tag1", label: "Enlace o contacto", placeholder: "sitio-web.com" },
      { key: "tag2", label: "Ubicación o detalle", placeholder: "Ciudad · Año" },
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

const curatedFieldsFor = (id: string): FieldDefinition[] => {
  const template = templateDefinitions.find((item) => item.id === id);
  if (!template) throw new Error(`No se encontró la plantilla de referencia: ${id}`);
  return template.fields;
};

const fieldsForLayout = (layout: SlideTemplate["layout"], variant?: SlideTemplate["variant"]): FieldDefinition[] => {
  const curatedIdByVariant: Partial<Record<NonNullable<SlideTemplate["variant"]>, string>> = {
    "caudex-cover": "cover-caudex",
    "innovation-cover": "cover-innovation",
    "caudex-chapter": "chapter",
    "caudex-closing": "closing",
    "innovation-stat": "key-stat",
    "caudex-intro": "caudex-team-intro",
    "innovation-company-pair": "innovation-company-pair",
    "innovation-compare": "innovation-operational-models",
    "caudex-porter": "caudex-porter",
    "innovation-leaders-table": "innovation-leaders-table",
    "innovation-local-hub": "innovation-local-hub",
    "innovation-benefits": "innovation-benefits",
    "caudex-identity": "caudex-identity",
    "caudex-products": "caudex-products",
    "caudex-market-segments": "caudex-market-segments",
    "caudex-pest": "caudex-pest",
    "caudex-levitt": "caudex-levitt",
    "caudex-microenvironment": "caudex-microenvironment",
    "caudex-org-chart": "caudex-org-chart",
    "caudex-digital-presence": "caudex-digital-presence",
  };
  const curatedId = variant ? curatedIdByVariant[variant] : undefined;
  if (curatedId) return curatedFieldsFor(curatedId);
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

const layoutForExample = (
  file: string,
  title: string,
  branch: string,
): { layout: SlideTemplate["layout"]; variant?: SlideTemplate["variant"] } => {
  if (file.startsWith("SlideChap")) return { layout: "divider", variant: "caudex-chapter" };
  if (file === "Slide01.astro") {
    return title.startsWith("Industria del Software")
      ? { layout: "cover", variant: "innovation-cover" }
      : { layout: "cover", variant: "caudex-cover" };
  }
  if (file === "Slide02.astro" && branch !== "presentacion/innovacion") {
    return { layout: "editorial", variant: "caudex-intro" };
  }
  if (branch !== "presentacion/innovacion" && file === "Slide03.astro") {
    return { layout: "cards", variant: "caudex-identity" };
  }
  if (branch !== "presentacion/innovacion" && file === "Slide04.astro") {
    return { layout: "cards", variant: "caudex-products" };
  }
  if (branch !== "presentacion/innovacion" && file === "Slide05.astro") {
    return { layout: "cards", variant: "caudex-market-segments" };
  }
  if (branch !== "presentacion/innovacion" && file === "Slide06.astro") {
    return { layout: "cards", variant: "caudex-pest" };
  }
  if (branch !== "presentacion/innovacion" && file === "SlideLevitt.astro") {
    return { layout: "cards", variant: "caudex-levitt" };
  }
  if (branch !== "presentacion/innovacion" && file === "SlideMicroentorno.astro") {
    return { layout: "cards", variant: "caudex-microenvironment" };
  }
  if (branch !== "presentacion/innovacion" && file === "SlideOrganigrama.astro") {
    return { layout: "cards", variant: "caudex-org-chart" };
  }
  if (branch !== "presentacion/innovacion" && file === "SlideRedes.astro") {
    return { layout: "cards", variant: "caudex-digital-presence" };
  }
  if (branch === "presentacion/innovacion" && file === "Slide03.astro") {
    return { layout: "cards", variant: "innovation-company-pair" };
  }
  if (branch === "presentacion/innovacion" && file === "Slide04.astro") {
    return { layout: "cards", variant: "innovation-leaders-table" };
  }
  if (branch === "presentacion/innovacion" && file === "Slide05.astro") {
    return { layout: "image", variant: "innovation-local-hub" };
  }
  if (branch === "presentacion/innovacion" && file === "Slide10.astro") {
    return { layout: "cards", variant: "innovation-benefits" };
  }
  if (branch === "presentacion/innovacion" && file === "Slide09.astro") {
    return { layout: "cards", variant: "innovation-compare" };
  }
  if (branch !== "presentacion/innovacion" && file === "Slide07.astro") {
    return { layout: "cards", variant: "caudex-porter" };
  }
  const normalizedTitle = title.toLocaleLowerCase();
  if (
    normalizedTitle.startsWith("cierre") ||
    normalizedTitle.includes("end of transmission") ||
    file === "Slide16.astro" ||
    file === "Slide17.astro"
  ) {
    return { layout: "closing", variant: "caudex-closing" };
  }

  const text = `${file} ${title}`.toLocaleLowerCase();
  if (/92\.8/.test(text)) return { layout: "stat", variant: "innovation-stat" };
  if (/crecimiento|proyecci|previsi[oó]n de ventas/.test(text)) return { layout: "stat" };
  if (/ecosistema|mercado|fuerzas|porter|pest|organigrama|recursos humanos|productos|actores|segmentos/.test(text)) {
    return { layout: "cards" };
  }
  if (/ventana|trabajo sin fronteras|panorama|hub tecnol[oó]gico|gigantes|l[ií]deres nacionales/.test(text)) {
    return { layout: "image" };
  }
  if (/conclusi[oó]n|propuesta viable|valor estrat[eé]gico|por qu[eé] elegir/.test(text)) return { layout: "quote" };
  return { layout: "editorial" };
};

const referenceTemplates = examplesByBranch.flatMap(({ branch, accent, slides }) =>
  slides.map(([file, title]) => {
    const { layout, variant } = layoutForExample(file, title, branch);
    return {
      id: `example-${branch.replaceAll("/", "-")}-${file.replaceAll("/", "-").replace(".astro", "")}`,
      name: title,
      description: `Ejemplo de diapositiva editable, adaptado de ${file}.`,
      source: `${branch} · ${file}`,
      layout,
      variant,
      accent,
      fields: fieldsForLayout(layout, variant),
    };
  }),
);

export const slideTemplates: SlideTemplate[] = referenceTemplates;
