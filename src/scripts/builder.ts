import { slideTemplates, type FieldDefinition, type SlideTemplate } from "../data/templates";

type ProjectSlide = {
  templateId: string;
  content: Record<string, string>;
};

const getElement = <T extends HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`No se encontró el elemento requerido: ${selector}`);
  return element;
};

const setupForm = getElement<HTMLFormElement>("#setup-form");
const setupView = getElement<HTMLElement>("#setup-view");
const templatesView = getElement<HTMLElement>("#templates-view");
const editorView = getElement<HTMLElement>("#editor-view");
const templateGrid = getElement<HTMLElement>("#template-grid");
const templateSearch = getElement<HTMLInputElement>("#template-search");
const templateSlideList = getElement<HTMLElement>("#template-slide-list");
const editorSlideList = getElement<HTMLElement>("#editor-slide-list");
const fieldList = getElement<HTMLElement>("#field-list");
const preview = getElement<HTMLElement>("#slide-preview");
const presentationMode = getElement<HTMLElement>("#presentation-mode");
const presentationSlide = getElement<HTMLElement>("#presentation-slide");
const presentationOverview = getElement<HTMLElement>("#presentation-overview");
const presentationDots = getElement<HTMLElement>("#presentation-dots");

let projectName = "";
let slides: ProjectSlide[] = [];
let activeIndex = 0;
let selectingTemplates = false;
let templatePage = 0;
let presentationMessageTimer = 0;

const templatesPerPage = 8;

const templateFor = (slide: ProjectSlide): SlideTemplate => {
  const template = slideTemplates.find((item) => item.id === slide.templateId);
  if (!template) throw new Error(`No se encontró la plantilla: ${slide.templateId}`);
  return template;
};

const slideAt = (index: number): ProjectSlide => {
  const slide = slides[index];
  if (!slide) throw new Error(`No se encontró la diapositiva ${index + 1}`);
  return slide;
};

const createSlide = (templateId: string, index: number): ProjectSlide => {
  const template = slideTemplates.find((item) => item.id === templateId);
  if (!template) throw new Error(`No se encontró la plantilla: ${templateId}`);
  const content = Object.fromEntries(
    template.fields.map((field) => [field.key, defaultValue(field, index)]),
  );
  return { templateId: template.id, content };
};

const defaultValue = (field: FieldDefinition, index: number): string => {
  if (field.key === "eyebrow") return `DIAPOSITIVA ${String(index + 1).padStart(2, "0")}`;
  if (field.key === "title") return index === 0 ? "Una idea que vale la pena compartir" : "";
  if (field.key === "chapterNumber") return String(index + 1).padStart(2, "0");
  if (field.type === "number") return field.placeholder;
  if (field.key === "body") return "";
  if (field.key.startsWith("point")) return "";
  if (field.key === "value") return "92,8 %";
  return "";
};

const setStage = (stage: "setup" | "templates" | "editor"): void => {
  setupView.hidden = stage !== "setup";
  templatesView.hidden = stage !== "templates";
  editorView.hidden = stage !== "editor";
  selectingTemplates = stage === "templates";
};

const createRailItem = (index: number, current: number): HTMLButtonElement => {
  const slide = slideAt(index);
  const template = templateFor(slide);
  const button = document.createElement("button");
  button.type = "button";
  button.className = `rail-item${index === current ? " active" : ""}`;
  button.setAttribute("aria-current", index === current ? "step" : "false");

  const number = document.createElement("span");
  number.className = "rail-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const text = document.createElement("span");
  text.className = "rail-item-text";
  const title = document.createElement("strong");
  title.textContent = slide.content.title || template.name;
  const subtitle = document.createElement("small");
  subtitle.textContent = template.name;
  text.append(title, subtitle);
  button.append(number, text);
  button.addEventListener("click", () => {
    activeIndex = index;
    render();
  });
  return button;
};

const renderSlideLists = (): void => {
  templateSlideList.replaceChildren();
  editorSlideList.replaceChildren();
  slides.forEach((_, index) => {
    templateSlideList.append(createRailItem(index, activeIndex));
    editorSlideList.append(createRailItem(index, activeIndex));
  });
  getElement<HTMLElement>("#rail-total").textContent = String(slides.length).padStart(2, "0");
  getElement<HTMLElement>("#editor-slide-total").textContent = String(slides.length).padStart(2, "0");
};

const renderTemplateCard = (template: SlideTemplate): HTMLElement => {
  const slide = slideAt(activeIndex);
  const card = document.createElement("button");
  card.type = "button";
  card.className = `template-card${slide.templateId === template.id ? " selected" : ""}`;
  card.setAttribute("aria-pressed", String(slide.templateId === template.id));
  card.style.setProperty("--template-accent", template.accent);

  const miniature = document.createElement("span");
  miniature.className = `template-miniature mini-${template.layout}`;
  miniature.setAttribute("aria-hidden", "true");
  miniature.innerHTML = '<i></i><i></i><i></i><i></i>';

  const info = document.createElement("span");
  info.className = "template-card-info";
  const name = document.createElement("strong");
  name.textContent = template.name;
  const description = document.createElement("span");
  description.textContent = template.description;
  const source = document.createElement("small");
  source.textContent = `Referencia: ${template.source}`;
  info.append(name, description, source);
  card.append(miniature, info);

  card.addEventListener("click", () => {
    const previous = slideAt(activeIndex);
    const updated = createSlide(template.id, activeIndex);
    updated.content = { ...updated.content, ...previous.content };
    slides[activeIndex] = updated;
    render();
  });
  return card;
};

const renderTemplatePicker = (): void => {
  const query = templateSearch.value.trim().toLocaleLowerCase();
  const matchingTemplates = slideTemplates.filter((template) =>
    `${template.name} ${template.description} ${template.source}`.toLocaleLowerCase().includes(query),
  );
  const pageCount = Math.max(1, Math.ceil(matchingTemplates.length / templatesPerPage));
  templatePage = Math.min(templatePage, pageCount - 1);
  const pageStart = templatePage * templatesPerPage;
  templateGrid.replaceChildren(...matchingTemplates.slice(pageStart, pageStart + templatesPerPage).map(renderTemplateCard));
  getElement<HTMLElement>("#template-empty").hidden = matchingTemplates.length > 0;
  getElement<HTMLElement>("#template-pagination").hidden = pageCount <= 1;
  getElement<HTMLElement>("#template-page-label").textContent =
    `Página ${templatePage + 1} de ${pageCount} · ${matchingTemplates.length} estilos`;
  getElement<HTMLButtonElement>("#template-page-prev").disabled = templatePage === 0;
  getElement<HTMLButtonElement>("#template-page-next").disabled = templatePage >= pageCount - 1;
  getElement<HTMLElement>("#active-slide-label").textContent =
    `DIAPOSITIVA ${String(activeIndex + 1).padStart(2, "0")}`;
  getElement<HTMLElement>("#template-step-count").textContent =
    `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  getElement<HTMLElement>("#template-selection-status").textContent =
    `${matchingTemplates.length} estilos · Seleccionado: ${templateFor(slideAt(activeIndex)).name}`;
  getElement<HTMLButtonElement>("#template-prev").disabled = activeIndex === 0;
  const next = getElement<HTMLButtonElement>("#template-next");
  next.textContent = activeIndex === slides.length - 1 ? "Editar contenido →" : "Siguiente diapositiva →";
};

const appendText = (parent: HTMLElement, tag: string, className: string, text: string): HTMLElement => {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
};

const exampleFor = (template: SlideTemplate, key: string, fallback: string): string =>
  template.fields.find((field) => field.key === key)?.placeholder || fallback;

const validImageUrl = (rawUrl: string): string | null => {
  if (!rawUrl.trim()) return null;
  try {
    const url = new URL(rawUrl.trim(), window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
};

const renderSlide = (target: HTMLElement, slideIndex: number): void => {
  const slide = slideAt(slideIndex);
  const template = templateFor(slide);
  const content = slide.content;
  const preservedClasses = [...target.classList].filter(
    (className) => className === "presentation-canvas" || className === "overview-thumbnail",
  );
  target.replaceChildren();
  target.className = `slide-canvas layout-${template.layout}${template.variant ? ` variant-${template.variant}` : ""} ${preservedClasses.join(" ")}`.trim();
  target.style.setProperty("--slide-accent", template.accent);

  const textBlock = document.createElement("div");
  textBlock.className = "slide-copy";
  if (content.eyebrow) appendText(textBlock, "p", "slide-eyebrow", content.eyebrow);

  if (template.variant === "caudex-cover") {
    const identity = document.createElement("div");
    identity.className = "caudex-cover-identity";
    appendText(identity, "span", "caudex-cover-rule", "");
    appendText(identity, "span", "caudex-cover-label", content.eyebrow || "NOMBRE DEL PROYECTO");
    appendText(identity, "h2", "slide-title", content.title || "Tu idea principal");
    appendText(identity, "span", "caudex-cover-divider", "");
    if (content.body) appendText(identity, "p", "slide-body", content.body);
    const tags = document.createElement("div");
    tags.className = "caudex-tags";
    ["tag1", "tag2", "tag3"].forEach((key, index) => {
      appendText(tags, "span", "caudex-tag", content[key] || `ETIQUETA ${index + 1}`);
    });
    identity.append(tags);
    const image = document.createElement("img");
    image.className = "caudex-cover-image";
    image.src = validImageUrl(content.imageUrl ?? "") ?? "/images/caudex-tree.svg";
    image.alt = content.imageUrl ? content.title || "Imagen de la portada" : "";
    target.append(identity, image);
    return;
  }

  if (template.variant === "innovation-cover") {
    const background = document.createElement("img");
    background.className = "innovation-cover-background";
    background.src = validImageUrl(content.imageUrl ?? "") ?? "/images/slide01-bg.webp";
    background.alt = "";
    background.setAttribute("aria-hidden", "true");
    const overlay = document.createElement("div");
    overlay.className = "innovation-cover-overlay";
    const identity = document.createElement("div");
    identity.className = "innovation-cover-identity";
    appendText(identity, "span", "innovation-cover-rule", "");
    appendText(identity, "h2", "slide-title", content.title || "El tema de tu presentación");
    if (content.body) appendText(identity, "p", "slide-body", content.body);
    appendText(identity, "p", "innovation-cover-label", content.eyebrow || "RELEVAMIENTOS & PERSPECTIVAS");
    target.append(background, overlay, identity);
    return;
  }

  if (template.variant === "caudex-chapter") {
    const chapterNumber = content.chapterNumber || String(slideIndex + 1).padStart(2, "0");
    appendText(target, "div", "chapter-back-number", chapterNumber);
    appendText(target, "div", "chapter-side-line", "");
    const chapter = document.createElement("div");
    chapter.className = "chapter-copy";
    appendText(chapter, "span", "chapter-label", content.eyebrow || "CAPÍTULO");
    appendText(chapter, "h2", "slide-title", content.title || "Nombre de la sección");
    if (content.body) appendText(chapter, "p", "slide-body", content.body);
    target.append(chapter);
    return;
  }

  if (template.variant === "caudex-closing") {
    appendText(target, "span", "closing-top-line", "");
    appendText(target, "span", "closing-bottom-line", "");
    const closing = document.createElement("div");
    closing.className = "closing-copy";
    if (content.eyebrow) appendText(closing, "p", "slide-eyebrow", content.eyebrow);
    appendText(closing, "h2", "slide-title", content.title || "Una última idea");
    appendText(closing, "span", "closing-divider", "");
    if (content.body) appendText(closing, "p", "slide-body", content.body);
    const links = document.createElement("div");
    links.className = "caudex-tags closing-tags";
    [content.tag1, content.tag2].filter(Boolean).forEach((value) => {
      appendText(links, "span", "caudex-tag", value);
    });
    if (links.childElementCount) closing.append(links);
    target.append(closing);
    return;
  }

  if (template.variant === "caudex-intro") {
    const header = document.createElement("header");
    header.className = "caudex-intro-header";
    appendText(header, "span", "caudex-intro-top-line", "");
    appendText(header, "p", "slide-eyebrow", content.eyebrow || "¿QUIÉNES SOMOS?");
    const columns = document.createElement("div");
    columns.className = "caudex-intro-columns";
    const intro = document.createElement("div");
    intro.className = "caudex-intro-main";
    appendText(intro, "h2", "slide-title", content.title || "Presentá tu equipo");
    if (content.body) appendText(intro, "p", "slide-body", content.body);
    const valueCards = document.createElement("div");
    valueCards.className = "caudex-value-cards";
    for (let index = 1; index <= 4; index += 1) {
      const card = document.createElement("div");
      card.className = "caudex-value-card";
      appendText(card, "h3", "", content[`point${index}`] || `Valor ${index}`);
      appendText(card, "p", "", content[`body${index}`] || "Agregá una breve descripción.");
      valueCards.append(card);
    }
    columns.append(intro, valueCards);
    target.append(header, columns);
    if (content.footer) appendText(target, "p", "caudex-intro-footer", content.footer);
    return;
  }

  if (template.variant === "caudex-identity") {
    const columns = document.createElement("div");
    columns.className = "caudex-identity-columns";
    for (const [key, label] of [["mission", "Misión"], ["vision", "Visión"]]) {
      const panel = document.createElement("article");
      panel.className = "caudex-identity-panel";
      appendText(panel, "h3", "", label);
      appendText(panel, "p", "", content[key] || exampleFor(template, key, "Escribí una breve descripción."));
      columns.append(panel);
    }
    const stack = document.createElement("div");
    stack.className = "caudex-identity-stack";
    appendText(stack, "span", "caudex-identity-stack-label", "Stack:");
    (content.stack || exampleFor(template, "stack", "React, Node.js, Astro, PostgreSQL, Prisma, TypeScript, C/C++"))
      .split(",")
      .map((technology) => technology.trim())
      .filter(Boolean)
      .forEach((technology) => appendText(stack, "span", "", technology));
    target.append(columns, stack);
    return;
  }

  if (template.variant === "caudex-products") {
    const heading = document.createElement("header");
    heading.className = "caudex-pattern-heading";
    appendText(heading, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "PRODUCTOS"));
    const title = content.title || exampleFor(template, "title", "Tres soluciones. Un ecosistema.");
    const titleParts = title.split(". ");
    const titleElement = document.createElement("h2");
    titleElement.className = "slide-title";
    titleElement.append(document.createTextNode(titleParts[0] || title));
    if (titleParts.length > 1) {
      titleElement.append(document.createElement("br"));
      appendText(titleElement, "span", "caudex-product-title-accent", titleParts.slice(1).join(". "));
    }
    heading.append(titleElement);
    const products = document.createElement("div");
    products.className = "caudex-product-grid";
    for (let index = 1; index <= 3; index += 1) {
      const card = document.createElement("article");
      card.className = "caudex-product-card";
      const name = content[`point${index}`] || exampleFor(template, `point${index}`, `Producto ${index}`);
      const imageUrl = validImageUrl(content[`image${index}`] ?? "");
      if (imageUrl) {
        const image = document.createElement("img");
        image.className = "caudex-product-logo";
        image.src = imageUrl;
        image.alt = `${name} logo`;
        card.append(image);
      }
      appendText(card, "span", "caudex-product-domain", content[`site${index}`] || exampleFor(template, `site${index}`, `${name.toLocaleLowerCase()}.app`));
      appendText(card, "h3", "", name);
      appendText(card, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Describí brevemente el producto."));
      const tag = content[`tag${index}`] || exampleFor(template, `tag${index}`, "");
      if (tag) appendText(card, "span", "caudex-product-tag", tag);
      products.append(card);
    }
    target.append(heading, products);
    if (content.footer) appendText(target, "p", "caudex-product-footer", content.footer);
    return;
  }

  if (template.variant === "caudex-market-segments") {
    appendText(target, "div", "caudex-segment-background-number", "2");
    const layout = document.createElement("div");
    layout.className = "caudex-market-layout";
    const information = document.createElement("div");
    information.className = "caudex-market-information";
    appendText(information, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "MERCADO OBJETIVO"));
    appendText(information, "h2", "slide-title", content.title || exampleFor(template, "title", "Dos segmentos. Un foco."));
    appendText(information, "p", "slide-body", content.body || exampleFor(template, "body", "Estrategia de segmentación diferenciada con productos específicos para cada nicho."));
    const stat = document.createElement("div");
    stat.className = "caudex-market-stat";
    appendText(stat, "strong", "", content.value || exampleFor(template, "value", "167"));
    appendText(stat, "span", "caudex-market-stat-label", content.statLabel || exampleFor(template, "statLabel", "escuelas técnicas en Santa Fe"));
    appendText(stat, "span", "caudex-market-stat-source", content.source || exampleFor(template, "source", "Consumo aparente · INDEC + Ministerio de Educación"));
    information.append(stat);
    const segments = document.createElement("div");
    segments.className = "caudex-segment-list";
    for (let index = 1; index <= 2; index += 1) {
      const card = document.createElement("article");
      card.className = "caudex-segment-card";
      const segmentHeading = document.createElement("div");
      segmentHeading.className = "caudex-segment-heading";
      const segmentInfo = document.createElement("div");
      appendText(segmentInfo, "span", "caudex-segment-label", `Segmento ${index === 1 ? "A" : "B"}`);
      appendText(segmentInfo, "h3", "", content[`segment${index}`] || exampleFor(template, `segment${index}`, `Segmento ${index}`));
      segmentHeading.append(segmentInfo);
      appendText(segmentHeading, "span", "caudex-segment-product", content[`tag${index}`] || exampleFor(template, `tag${index}`, `PRODUCTO ${index}`));
      card.append(segmentHeading);
      appendText(card, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Describí el segmento y su necesidad."));
      segments.append(card);
    }
    layout.append(information, segments);
    appendText(layout, "p", "caudex-segment-footer", content.footer || exampleFor(template, "footer", "Precios en pesos · SaaS · Sin instalación local"));
    target.append(layout);
    return;
  }

  if (template.variant === "caudex-pest") {
    const heading = document.createElement("header");
    heading.className = "caudex-pattern-heading";
    appendText(heading, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "ANÁLISIS PEST · MACROENTORNO"));
    appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "Contexto que nos impulsa"));
    const factors = document.createElement("div");
    factors.className = "caudex-pest-grid";
    ["T", "E", "C", "L"].forEach((initial, offset) => {
      const index = offset + 1;
      const card = document.createElement("article");
      card.className = "caudex-pest-card";
      const factor = content[`point${index}`] || exampleFor(template, `point${index}`, `Factor ${index}`);
      appendText(card, "span", "caudex-pest-initial", initial);
      const details = document.createElement("div");
      details.className = "caudex-pest-details";
      appendText(details, "h3", "", factor);
      appendText(details, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Describí el impacto del factor."));
      appendText(details, "span", "caudex-pest-impact", content[`value${index}`] || exampleFor(template, `value${index}`, "Impacto"));
      card.append(details);
      factors.append(card);
    });
    target.append(heading, factors);
    return;
  }

  if (template.variant === "caudex-levitt") {
    const heading = document.createElement("header");
    heading.className = "caudex-pattern-heading";
    appendText(heading, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "PROPUESTA DE VALOR · MODELO LEVITT"));
    appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "Niveles del producto"));
    const layout = document.createElement("div");
    layout.className = "caudex-levitt-layout";
    const diagram = document.createElement("div");
    diagram.className = "caudex-levitt-diagram";
    diagram.setAttribute("aria-hidden", "true");
    for (const index of [4, 3, 2, 1]) {
      const ring = document.createElement("div");
      ring.className = `caudex-levitt-ring caudex-levitt-ring-${index}`;
      const label =
        index === 1
          ? (content.point1 || exampleFor(template, "point1", "Producto genérico")).replace(/^producto\s*/i, "")
          : content[`point${index}`] || exampleFor(template, `point${index}`, `Nivel ${index}`);
      appendText(ring, "span", "", index === 1 ? `CORE\n${label}` : label);
      diagram.append(ring);
    }
    const levels = document.createElement("div");
    levels.className = "caudex-levitt-levels";
    for (let index = 1; index <= 4; index += 1) {
      const card = document.createElement("article");
      card.className = `caudex-levitt-card caudex-levitt-card-${index}`;
      appendText(card, "h3", "", `${index}. ${content[`point${index}`] || exampleFor(template, `point${index}`, `Producto nivel ${index}`)}`);
      appendText(card, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Describí el beneficio de este nivel."));
      levels.append(card);
    }
    layout.append(diagram, levels);
    target.append(heading, layout);
    return;
  }

  if (template.variant === "caudex-microenvironment") {
    const heading = document.createElement("header");
    heading.className = "caudex-pattern-heading";
    appendText(heading, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "DIAGNÓSTICO · MICROENTORNO"));
    appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "El entorno inmediato"));
    const cards = document.createElement("div");
    cards.className = "caudex-microenvironment-grid";
    const icons = ["◉", "↔", "⌘", "▦"];
    for (let index = 1; index <= 4; index += 1) {
      const card = document.createElement("article");
      card.className = `caudex-microenvironment-card caudex-microenvironment-card-${index}`;
      appendText(card, "span", "caudex-microenvironment-icon", icons[index - 1] ?? "•");
      const copy = document.createElement("div");
      copy.className = "caudex-microenvironment-copy";
      appendText(copy, "h3", "", content[`point${index}`] || exampleFor(template, `point${index}`, `Actor ${index}`));
      appendText(copy, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Describí su vínculo con la organización."));
      card.append(copy);
      cards.append(card);
    }
    const footer = document.createElement("div");
    footer.className = "caudex-microenvironment-footer";
    appendText(footer, "span", "", content.footer || exampleFor(template, "footer", "Actores que condicionan y potencian la operación"));
    target.append(heading, cards, footer);
    return;
  }

  if (template.variant === "caudex-org-chart") {
    const heading = document.createElement("header");
    heading.className = "caudex-pattern-heading";
    appendText(heading, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "RECURSOS HUMANOS · ESTRUCTURA"));
    appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "Organigrama funcional"));
    const structure = document.createElement("div");
    structure.className = "caudex-org-structure";
    const connections = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    connections.classList.add("caudex-org-connections");
    connections.setAttribute("viewBox", "0 0 100 100");
    connections.setAttribute("preserveAspectRatio", "none");
    connections.setAttribute("aria-hidden", "true");
    [
      "M50 25 V36",
      "M12.5 36 H87.5",
      "M12.5 36 V40 M37.5 36 V40 M62.5 36 V40 M87.5 36 V40",
      "M50 36 V68",
      "M25 68 H75",
      "M25 68 V76 M50 68 V76 M75 68 V76",
    ].forEach((pathData) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.classList.add("caudex-org-connection");
      path.setAttribute("d", pathData);
      connections.append(path);
    });
    const root = document.createElement("article");
    root.className = "caudex-org-root";
    appendText(root, "span", "", content.rootLabel || exampleFor(template, "rootLabel", "DIRECCIÓN GENERAL"));
    appendText(root, "strong", "", content.rootName || exampleFor(template, "rootName", "Mesa Co-Fundadora"));
    const departments = document.createElement("div");
    departments.className = "caudex-org-departments";
    for (let index = 1; index <= 7; index += 1) {
      const department = document.createElement("article");
      department.className = `caudex-org-node caudex-org-node-${index}`;
      appendText(department, "strong", "", content[`point${index}`] || exampleFor(template, `point${index}`, `Área ${index}`));
      appendText(department, "span", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Función del área"));
      departments.append(department);
    }
    structure.append(connections, root, departments);
    const footer = document.createElement("p");
    footer.className = "caudex-org-footer";
    appendText(footer, "span", "", content.footer || exampleFor(template, "footer", "Convenio IT · remoto/híbrido · talento local"));
    target.append(heading, structure, footer);
    return;
  }

  if (template.variant === "caudex-digital-presence") {
    const heading = document.createElement("header");
    heading.className = "caudex-pattern-heading";
    appendText(heading, "p", "slide-eyebrow", content.eyebrow || exampleFor(template, "eyebrow", "PLAN COMERCIAL · PROMOCIÓN"));
    appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "Presencia digital activa"));
    const channels = document.createElement("div");
    channels.className = "caudex-digital-presence-grid";
    const images = ["/images/github.png", "/images/instagram.png", "/images/linkedin-profile.png", "/images/portfolio.png"];
    for (let index = 1; index <= 4; index += 1) {
      const card = document.createElement("article");
      card.className = "caudex-digital-presence-card";
      appendText(card, "h3", "", content[`point${index}`] || exampleFor(template, `point${index}`, `Canal ${index}`));
      const frame = document.createElement("div");
      frame.className = "caudex-digital-presence-frame";
      const image = document.createElement("img");
      image.src = validImageUrl(content[`image${index}`] ?? "") ?? images[index - 1] ?? "/images/portfolio.png";
      image.alt = `${content[`point${index}`] || exampleFor(template, `point${index}`, `Canal ${index}`)} Caudex`;
      image.loading = "lazy";
      frame.append(image);
      card.append(frame);
      appendText(card, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Objetivo del canal"));
      channels.append(card);
    }
    const note = document.createElement("div");
    note.className = "caudex-digital-presence-note";
    appendText(note, "span", "", content.footer || exampleFor(template, "footer", "Venta directa · demo · piloto 30 días"));
    target.append(heading, channels, note);
    return;
  }

  if (template.variant === "innovation-local-hub") {
    const contentGrid = document.createElement("div");
    contentGrid.className = "innovation-hub-layout";
    const information = document.createElement("div");
    information.className = "innovation-hub-information";
    appendText(information, "h2", "slide-title", content.title || "Hub Tecnológico Local");
    appendText(information, "h3", "innovation-hub-subtitle", content.subtitle || "Cluster TIC");
    const metrics = document.createElement("div");
    metrics.className = "innovation-hub-metrics";
    for (let index = 1; index <= 2; index += 1) {
      const metric = document.createElement("div");
      metric.className = "innovation-hub-metric";
      appendText(metric, "strong", "", content[`value${index}`] || exampleFor(template, `value${index}`, "> 0"));
      appendText(metric, "span", "", content[`label${index}`] || `Métrica ${index}`);
      metrics.append(metric);
    }
    information.append(metrics);
    appendText(information, "p", "slide-body", content.body || exampleFor(template, "body", ""));
    const organizations = document.createElement("div");
    organizations.className = "innovation-hub-organizations";
    for (let index = 1; index <= 4; index += 1) {
      const organization = document.createElement("div");
      organization.className = "innovation-hub-organization";
      appendText(organization, "strong", "", content[`point${index}`] || exampleFor(template, `point${index}`, `Organización ${index}`));
      appendText(organization, "span", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Descripción"));
      organizations.append(organization);
    }
    information.append(organizations);

    const map = document.createElement("div");
    map.className = "innovation-hub-map";
    const image = document.createElement("img");
    image.src = validImageUrl(content.imageUrl ?? "") ?? "/images/map-bg.webp";
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    appendText(map, "span", "innovation-hub-marker", "");
    appendText(map, "span", "innovation-hub-location", content.location || exampleFor(template, "location", "REGIÓN"));
    map.prepend(image);
    contentGrid.append(information, map);
    target.append(contentGrid);
    return;
  }

  if (template.layout === "stat") {
    if (template.variant === "innovation-stat") {
      const statLayout = document.createElement("div");
      statLayout.className = "innovation-stat-layout";
      const lead = document.createElement("div");
      lead.className = "innovation-stat-lead";
      appendText(lead, "div", "stat-value", content.value || "92,8 %");
      appendText(lead, "h2", "innovation-stat-title", content.title || "Una idea sobre el dato");
      if (content.body) appendText(lead, "p", "slide-body", content.body);
      const details = document.createElement("div");
      details.className = "innovation-stat-details";
      ["point1", "point2"].forEach((key, index) => {
        const detail = document.createElement("div");
        detail.className = "innovation-stat-card";
        appendText(detail, "span", "slide-card-number", `0${index + 1}`);
        appendText(detail, "p", "slide-card-text", content[key] || `Idea relacionada ${index + 1}`);
        details.append(detail);
      });
      statLayout.append(lead, details);
      if (content.eyebrow) appendText(statLayout, "p", "slide-eyebrow", content.eyebrow);
      target.append(statLayout);
      return;
    }

    const statLayout = document.createElement("div");
    statLayout.className = "stat-layout";
    appendText(statLayout, "div", "stat-value", content.value || "92,8 %");
    const text = document.createElement("div");
    text.className = "stat-copy";
    appendText(text, "h2", "slide-title", content.title || "Tu título va acá");
    if (content.body) appendText(text, "p", "slide-body", content.body);
    statLayout.append(text);
    if (content.eyebrow) appendText(statLayout, "p", "slide-eyebrow", content.eyebrow);
    target.append(statLayout);
    return;
  }

  if (template.layout === "quote") {
    appendText(textBlock, "blockquote", "slide-title quote-text", content.title || "Tu idea fuerza va acá");
    if (content.body) appendText(textBlock, "p", "slide-body quote-author", content.body);
    target.append(textBlock);
    return;
  }

  appendText(textBlock, "h2", "slide-title", content.title || "Tu título va acá");
  if (content.body) appendText(textBlock, "p", "slide-body", content.body);

  if (template.layout === "cards") {
    if (template.variant === "innovation-leaders-table") {
      const heading = document.createElement("header");
      heading.className = "innovation-table-heading";
      appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "Líderes nacionales"));
      appendText(heading, "span", "innovation-compare-label", content.eyebrow || exampleFor(template, "eyebrow", "MARKET_OVERVIEW"));
      const wrapper = document.createElement("div");
      wrapper.className = "innovation-table-wrapper";
      const table = document.createElement("table");
      const headers = ["Empresa", "Tipo", "Servicios", "Mercado", "Empleados", "Tecnologías"];
      const thead = document.createElement("thead");
      const headerRow = document.createElement("tr");
      headers.forEach((header) => appendText(headerRow, "th", "", header));
      thead.append(headerRow);
      table.append(thead);
      const tbody = document.createElement("tbody");
      for (let rowIndex = 0; rowIndex < 6; rowIndex += 1) {
        const row = document.createElement("tr");
        for (let columnIndex = 0; columnIndex < headers.length; columnIndex += 1) {
          const key = `cell${rowIndex + 1}_${columnIndex + 1}`;
          appendText(row, "td", columnIndex === 0 ? "table-primary-cell" : "", content[key] || exampleFor(template, key, "—"));
        }
        tbody.append(row);
      }
      table.append(tbody);
      wrapper.append(table);
      target.append(heading, wrapper);
      return;
    }

    if (template.variant === "innovation-benefits") {
      const heading = document.createElement("header");
      heading.className = "innovation-benefits-heading";
      appendText(heading, "h2", "slide-title", content.title || exampleFor(template, "title", "Ventajas y arraigo local"));
      appendText(heading, "span", "innovation-compare-label", content.eyebrow || exampleFor(template, "eyebrow", "BENEFITS"));
      const cards = document.createElement("div");
      cards.className = "innovation-benefit-cards";
      for (let index = 1; index <= 3; index += 1) {
        const card = document.createElement("article");
        card.className = "innovation-benefit-card";
        appendText(card, "span", "innovation-benefit-number", `0${index}`);
        const contentBlock = document.createElement("div");
        contentBlock.className = "innovation-benefit-content";
        appendText(contentBlock, "span", "innovation-benefit-icon", ["↔", "↯", "⌂"][index - 1]);
        appendText(contentBlock, "h3", "", content[`point${index}`] || exampleFor(template, `point${index}`, `Ventaja ${index}`));
        appendText(contentBlock, "p", "", content[`body${index}`] || exampleFor(template, `body${index}`, "Agregá una descripción."));
        card.append(contentBlock);
        cards.append(card);
      }
      target.append(heading, cards);
      return;
    }

    if (template.variant === "innovation-company-pair") {
      const heading = document.createElement("header");
      heading.className = "innovation-pair-heading";
      appendText(heading, "h2", "slide-title", content.title || "Empresas destacadas");
      const cards = document.createElement("div");
      cards.className = "innovation-company-pair";
      for (let index = 1; index <= 2; index += 1) {
        const card = document.createElement("article");
        card.className = "innovation-company-card";
        const image = document.createElement("img");
        image.className = "innovation-company-image";
        image.src =
          validImageUrl(content[`image${index}`] ?? "") ??
          (index === 1 ? "/images/globant-bg.webp" : "/images/meli-bg.webp");
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        const body = document.createElement("div");
        body.className = "innovation-company-body";
        appendText(body, "h3", "", content[`point${index}`] || `Empresa ${index}`);
        appendText(body, "strong", "innovation-company-value", content[`value${index}`] || "+0");
        appendText(body, "span", "innovation-company-caption", content[`body${index}`] || "Dato principal");
        const specialties = document.createElement("div");
        specialties.className = "innovation-company-tags";
        const tagKeys = index === 1 ? ["tag1", "tag2"] : ["tag3", "tag4"];
        tagKeys.forEach((key, tagIndex) => {
          appendText(specialties, "span", "", content[key] || `Especialidad ${tagIndex + 1}`);
        });
        body.append(specialties);
        card.append(image, body);
        cards.append(card);
      }
      target.append(heading, cards);
      return;
    }

    if (template.variant === "innovation-compare") {
      const heading = document.createElement("header");
      heading.className = "innovation-compare-heading";
      appendText(heading, "h2", "slide-title", content.title || "Dos formas de hacer");
      appendText(heading, "span", "innovation-compare-label", content.eyebrow || "COMPARATIVA");
      const columns = document.createElement("div");
      columns.className = "innovation-compare-columns";
      for (let index = 1; index <= 2; index += 1) {
        const card = document.createElement("article");
        card.className = `innovation-compare-card compare-card-${index}`;
        appendText(card, "span", "innovation-compare-kicker", content[`point${index}`] || `Enfoque ${index}`);
        appendText(card, "h3", "", content[`value${index}`] || "Modelo");
        const items = document.createElement("ul");
        const tagKeys = index === 1 ? ["body1", "tag1", "tag2"] : ["body2", "tag3", "tag4"];
        tagKeys.forEach((key, itemIndex) => {
          appendText(items, "li", "", content[key] || `Característica ${itemIndex + 1}`);
        });
        card.append(items);
        columns.append(card);
      }
      target.append(heading, columns);
      return;
    }

    if (template.variant === "caudex-porter") {
      const heading = document.createElement("header");
      heading.className = "porter-heading";
      appendText(heading, "p", "slide-eyebrow", content.eyebrow || "5 FUERZAS COMPETITIVAS · PORTER");
      appendText(heading, "h2", "slide-title", content.title || "El ecosistema competitivo");
      const rows = document.createElement("div");
      rows.className = "porter-rows";
      for (let index = 1; index <= 5; index += 1) {
        const row = document.createElement("div");
        row.className = "porter-row";
        appendText(row, "strong", "", content[`point${index}`] || `Fuerza ${index}`);
        const track = document.createElement("span");
        track.className = "porter-track";
        const fill = document.createElement("span");
        fill.className = "porter-fill";
        const rawValue = Number(content[`value${index}`]);
        fill.style.width = `${Number.isFinite(rawValue) ? Math.min(100, Math.max(0, rawValue)) : 50}%`;
        track.append(fill);
        row.append(track);
        appendText(row, "span", "porter-rating", content[`body${index}`] || "Sin valorar");
        rows.append(row);
      }
      target.append(heading, rows);
      if (content.body) appendText(target, "p", "porter-note", content.body);
      return;
    }

    const cards = document.createElement("div");
    cards.className = "slide-cards";
    ["point1", "point2", "point3"].forEach((key, index) => {
      const card = document.createElement("div");
      card.className = "slide-card";
      appendText(card, "span", "slide-card-number", `0${index + 1}`);
      appendText(card, "p", "slide-card-text", content[key] || `Idea clave ${index + 1}`);
      cards.append(card);
    });
    target.append(textBlock, cards);
    return;
  }

  const imageUrl = validImageUrl(content.imageUrl ?? "");
  if (imageUrl && ["cover", "editorial", "image"].includes(template.layout)) {
    const image = document.createElement("img");
    image.className = "slide-image";
    image.src = imageUrl;
    image.alt = content.title || "Imagen de la diapositiva";
    image.loading = "lazy";
    target.append(textBlock, image);
  } else {
    target.append(textBlock);
  }
};

const renderFields = (): void => {
  const slide = slideAt(activeIndex);
  const template = templateFor(slide);
  fieldList.replaceChildren();
  getElement<HTMLElement>("#editor-project-name").textContent = projectName;
  getElement<HTMLElement>("#editor-slide-number").textContent =
    `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  getElement<HTMLElement>("#editor-slide-title").textContent = template.name;
  getElement<HTMLElement>("#preview-layout-name").textContent = template.name;
  getElement<HTMLElement>("#preview-counter").textContent =
    `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

  for (const field of template.fields) {
    const wrapper = document.createElement("div");
    wrapper.className = `field${field.type === "textarea" ? " field-tall" : ""}`;
    const label = document.createElement("label");
    label.htmlFor = `field-${field.key}`;
    label.textContent = field.label;
    const input: HTMLInputElement | HTMLTextAreaElement =
      field.type === "textarea" ? document.createElement("textarea") : document.createElement("input");
    input.id = `field-${field.key}`;
    input.name = field.key;
    input.placeholder = field.placeholder;
    input.value = slide.content[field.key] ?? "";
    if (input instanceof HTMLInputElement) {
      input.type = field.type === "url" ? "url" : field.type === "number" ? "number" : "text";
      if (field.type === "url") input.autocomplete = "url";
      if (field.type === "number") {
        if (field.min !== undefined) input.min = String(field.min);
        if (field.max !== undefined) input.max = String(field.max);
      }
    } else {
      input.rows = 3;
    }
    input.addEventListener("input", () => {
      slideAt(activeIndex).content[field.key] = input.value;
      if (field.type === "url") {
        const valid = !input.value.trim() || validImageUrl(input.value) !== null;
        input.setAttribute("aria-invalid", String(!valid));
        getElement<HTMLElement>(`#field-error-${field.key}`).textContent = valid
          ? ""
          : "Ingresá una URL válida que use http o https.";
      }
      renderSlide(preview, activeIndex);
      renderSlideLists();
      if (!presentationMode.hidden) renderSlide(presentationSlide, activeIndex);
    });
    wrapper.append(label, input);
    if (field.type === "url") {
      appendText(wrapper, "small", "field-hint", "Usá una URL pública de imagen (http o https).");
      const error = document.createElement("small");
      error.id = `field-error-${field.key}`;
      error.className = "field-error";
      wrapper.append(error);
    }
    fieldList.append(wrapper);
  }
  renderSlide(preview, activeIndex);
};

const renderEditor = (): void => {
  renderSlideLists();
  renderFields();
  getElement<HTMLButtonElement>("#editor-prev").disabled = activeIndex === 0;
  getElement<HTMLButtonElement>("#editor-next").disabled = activeIndex === slides.length - 1;
  getElement<HTMLButtonElement>("#remove-slide-button").disabled = slides.length <= 1;
  getElement<HTMLButtonElement>("#add-slide-button").disabled = slides.length >= 30;
};

const render = (): void => {
  renderSlideLists();
  if (selectingTemplates) renderTemplatePicker();
  else renderEditor();
};

const updatePresentationControls = (): void => {
  getElement<HTMLElement>("#presentation-count").textContent =
    `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  getElement<HTMLElement>("#presentation-title").textContent = projectName;
  presentationDots.replaceChildren();
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `presentation-dot${index === activeIndex ? " active" : ""}`;
    dot.setAttribute("aria-label", `Ir a la diapositiva ${index + 1}`);
    dot.setAttribute("aria-current", index === activeIndex ? "true" : "false");
    dot.addEventListener("click", () => goToSlide(index));
    presentationDots.append(dot);
  });
  getElement<HTMLButtonElement>("#presentation-prev").disabled = activeIndex === 0;
  getElement<HTMLButtonElement>("#presentation-next").disabled = activeIndex === slides.length - 1;
};

const renderOverview = (): void => {
  presentationOverview.replaceChildren();
  slides.forEach((slide, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `overview-card${index === activeIndex ? " active" : ""}`;
    card.setAttribute("aria-label", `Mostrar diapositiva ${index + 1}: ${slide.content.title || templateFor(slide).name}`);
    const thumbnail = document.createElement("article");
    renderSlide(thumbnail, index);
    thumbnail.classList.add("overview-thumbnail");
    const caption = document.createElement("span");
    caption.textContent = `${String(index + 1).padStart(2, "0")} · ${slide.content.title || templateFor(slide).name}`;
    card.append(thumbnail, caption);
    card.addEventListener("click", () => {
      goToSlide(index);
      closeOverview();
    });
    presentationOverview.append(card);
  });
};

const closeOverview = (): void => {
  presentationOverview.hidden = true;
  presentationSlide.hidden = false;
  presentationMode.classList.remove("overview");
  getElement<HTMLButtonElement>("#overview-toggle").textContent = "Vista general";
};

const toggleOverview = (): void => {
  if (!presentationOverview.hidden) {
    closeOverview();
    return;
  }
  renderOverview();
  presentationOverview.hidden = false;
  presentationSlide.hidden = true;
  presentationMode.classList.add("overview");
  getElement<HTMLButtonElement>("#overview-toggle").textContent = "Cerrar vista";
};

const showPresentationMessage = (message: string): void => {
  const element = getElement<HTMLElement>("#presentation-message");
  element.textContent = message;
  element.hidden = false;
  window.clearTimeout(presentationMessageTimer);
  presentationMessageTimer = window.setTimeout(() => {
    element.hidden = true;
  }, 4500);
};

const updateFullscreenLabel = (): void => {
  getElement<HTMLButtonElement>("#fullscreen-toggle").textContent =
    document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa";
};

const toggleFullscreen = async (): Promise<void> => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await presentationMode.requestFullscreen();
  } catch {
    showPresentationMessage("El navegador no permitió cambiar a pantalla completa.");
  }
};

const openPresentation = (): void => {
  closeOverview();
  renderSlide(presentationSlide, activeIndex);
  updatePresentationControls();
  presentationMode.hidden = false;
  document.body.classList.add("is-presenting");
};

const closePresentation = (): void => {
  closeOverview();
  presentationMode.hidden = true;
  document.body.classList.remove("is-presenting");
  if (document.fullscreenElement) {
    void document.exitFullscreen().catch(() => {
      showPresentationMessage("No se pudo salir de pantalla completa.");
    });
  }
};

const goToSlide = (index: number): void => {
  const previousIndex = activeIndex;
  activeIndex = Math.max(0, Math.min(slides.length - 1, index));
  render();
  if (!presentationMode.hidden) {
    renderSlide(presentationSlide, activeIndex);
    updatePresentationControls();
    if (presentationOverview.hidden && activeIndex !== previousIndex) {
      presentationSlide.classList.remove("slide-enter-next", "slide-enter-prev");
      void presentationSlide.offsetWidth;
      presentationSlide.classList.add(activeIndex > previousIndex ? "slide-enter-next" : "slide-enter-prev");
    }
  }
};

const moveSlide = (direction: -1 | 1): void => {
  goToSlide(activeIndex + direction);
};

const chooseRandomTemplate = (
  layouts: SlideTemplate["layout"][],
  previousLayout?: SlideTemplate["layout"],
): SlideTemplate => {
  const available = slideTemplates.filter((template) => layouts.includes(template.layout));
  const availableLayouts = [...new Set(available.map((template) => template.layout))];
  const variedLayouts = previousLayout
    ? availableLayouts.filter((layout) => layout !== previousLayout)
    : availableLayouts;
  const chosenLayout = variedLayouts[Math.floor(Math.random() * variedLayouts.length)] ?? availableLayouts[0];
  const candidates = available.filter((template) => template.layout === chosenLayout);
  const template = candidates[Math.floor(Math.random() * candidates.length)];
  if (!template) throw new Error(`No hay plantillas para los diseños: ${layouts.join(", ")}`);
  return template;
};

const assignTemplate = (index: number, template: SlideTemplate): void => {
  const current = slideAt(index);
  const updated = createSlide(template.id, index);
  updated.content = { ...updated.content, ...current.content };
  slides[index] = updated;
};

const randomizeTemplateStyles = (): void => {
  if (slides.length === 1) {
    assignTemplate(0, chooseRandomTemplate(["cover"]));
  } else {
    let previousLayout: SlideTemplate["layout"] | undefined;
    for (let index = 0; index < slides.length; index += 1) {
      const layouts: SlideTemplate["layout"][] =
        index === 0
          ? ["cover"]
          : index === slides.length - 1
            ? ["closing", "quote"]
            : ["editorial", "cards", "stat", "image", "quote"];
      const template = chooseRandomTemplate(layouts, previousLayout);
      assignTemplate(index, template);
      previousLayout = template.layout;
    }
  }
  templateSearch.value = "";
  templatePage = 0;
  render();
  getElement<HTMLElement>("#template-selection-status").textContent =
    "Listo: apertura, desarrollo y cierre elegidos con criterio.";
};

setupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(setupForm);
  const name = String(formData.get("projectName") ?? "").trim();
  const count = Number(formData.get("slideCount"));
  if (!name || !Number.isInteger(count) || count < 1 || count > 30) return;

  projectName = name;
  activeIndex = 0;
  slides = Array.from({ length: count }, (_, index) =>
    createSlide(index === 0 ? "example-develop-Slide01" : "example-develop-Slide02", index),
  );
  getElement<HTMLElement>("#project-status").textContent = projectName;
  setStage("templates");
  render();
});

getElement<HTMLButtonElement>("#template-prev").addEventListener("click", () => moveSlide(-1));
templateSearch.addEventListener("input", () => {
  templatePage = 0;
  renderTemplatePicker();
});
getElement<HTMLButtonElement>("#template-page-prev").addEventListener("click", () => {
  templatePage = Math.max(0, templatePage - 1);
  renderTemplatePicker();
});
getElement<HTMLButtonElement>("#template-page-next").addEventListener("click", () => {
  templatePage += 1;
  renderTemplatePicker();
});
getElement<HTMLButtonElement>("#randomize-templates").addEventListener("click", randomizeTemplateStyles);
getElement<HTMLButtonElement>("#template-next").addEventListener("click", () => {
  if (activeIndex < slides.length - 1) moveSlide(1);
  else {
    setStage("editor");
    render();
  }
});
getElement<HTMLButtonElement>("#editor-prev").addEventListener("click", () => moveSlide(-1));
getElement<HTMLButtonElement>("#editor-next").addEventListener("click", () => moveSlide(1));

document.querySelectorAll<HTMLButtonElement>('[data-action="back-setup"]').forEach((button) => {
  button.addEventListener("click", () => setStage("setup"));
});
document.querySelectorAll<HTMLButtonElement>('[data-action="back-templates"]').forEach((button) => {
  button.addEventListener("click", () => {
    setStage("templates");
    render();
  });
});

getElement<HTMLButtonElement>("#add-slide-button").addEventListener("click", () => {
  if (slides.length >= 30) return;
  slides.push(createSlide("example-develop-Slide02", slides.length));
  activeIndex = slides.length - 1;
  render();
});
getElement<HTMLButtonElement>("#remove-slide-button").addEventListener("click", () => {
  if (slides.length <= 1) return;
  slides.splice(activeIndex, 1);
  activeIndex = Math.min(activeIndex, slides.length - 1);
  render();
});

getElement<HTMLButtonElement>("#present-button").addEventListener("click", openPresentation);
getElement<HTMLButtonElement>("#close-presentation").addEventListener("click", closePresentation);
getElement<HTMLButtonElement>("#presentation-prev").addEventListener("click", () => moveSlide(-1));
getElement<HTMLButtonElement>("#presentation-next").addEventListener("click", () => moveSlide(1));
getElement<HTMLButtonElement>("#overview-toggle").addEventListener("click", toggleOverview);
getElement<HTMLButtonElement>("#fullscreen-toggle").addEventListener("click", () => void toggleFullscreen());
document.addEventListener("fullscreenchange", updateFullscreenLabel);
presentationMode.addEventListener(
  "wheel",
  (event) => {
    if (presentationMode.hidden || !presentationOverview.hidden || event.ctrlKey || event.deltaY === 0) return;
    event.preventDefault();
    moveSlide(event.deltaY > 0 ? 1 : -1);
  },
  { passive: false },
);

let touchStartX: number | null = null;
presentationMode.addEventListener(
  "touchstart",
  (event) => {
    const touch = event.changedTouches.item(0);
    if (touch) touchStartX = touch.clientX;
  },
  { passive: true },
);
presentationMode.addEventListener(
  "touchend",
  (event) => {
    const touch = event.changedTouches.item(0);
    if (touchStartX === null) return;
    const distance = touch.clientX - touchStartX;
    touchStartX = null;
    if (!touch || !presentationOverview.hidden) return;
    if (Math.abs(distance) > 48) moveSlide(distance < 0 ? 1 : -1);
  },
  { passive: true },
);
document.addEventListener("keydown", (event) => {
  if (presentationMode.hidden) return;
  if (event.key === "Escape") {
    if (!presentationOverview.hidden) closeOverview();
    else closePresentation();
  }
  if (presentationOverview.hidden && (event.key === "ArrowRight" || event.key === " ")) {
    event.preventDefault();
    moveSlide(1);
  }
  if (presentationOverview.hidden && event.key === "ArrowLeft") {
    event.preventDefault();
    moveSlide(-1);
  }
  if (presentationOverview.hidden && event.key === "Home") goToSlide(0);
  if (presentationOverview.hidden && event.key === "End") goToSlide(slides.length - 1);
});
