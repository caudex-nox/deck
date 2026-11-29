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
  target.className = `slide-canvas layout-${template.layout} ${preservedClasses.join(" ")}`.trim();
  target.style.setProperty("--slide-accent", template.accent);

  const textBlock = document.createElement("div");
  textBlock.className = "slide-copy";
  if (content.eyebrow) appendText(textBlock, "p", "slide-eyebrow", content.eyebrow);

  if (template.layout === "stat") {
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
      input.type = field.type === "url" ? "url" : "text";
      if (field.type === "url") input.autocomplete = "url";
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
    createSlide(index === 0 ? "cover-caudex" : "company-intro", index),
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
  slides.push(createSlide("company-intro", slides.length));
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
