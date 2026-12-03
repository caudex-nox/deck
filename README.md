<p align="center">
  <img src="public/deck.svg" width="160" alt="Deck">
</p>

# Deck

Deck es un creador de presentaciones web: permite armar una presentación a partir de estilos inspirados en las diapositivas de este repositorio y sus ramas. Cada diapositiva se configura por separado, con texto e imágenes mediante URL, y se puede presentar directamente en el navegador.

El proyecto no requiere cuenta ni backend. Los datos viven en memoria y se pierden al recargar la página o cerrar la pestaña.

## Empezar

Requiere Node.js `>=22.12.0` y pnpm.

```sh
pnpm install
pnpm dev
```

Abrí `http://localhost:4321`. Para crear una presentación:

1. Indicá un nombre y una cantidad inicial de 1 a 30 diapositivas.
2. Elegí un estilo para cada diapositiva o usá **Estilos al azar** para generar una secuencia con apertura, desarrollo y cierre.
3. Editá sus textos y, cuando el estilo lo permita, agregá una URL pública de imagen.
4. Usá **Presentar** para recorrer la presentación. Podés navegar con los controles, puntos, teclado, rueda o gestos táctiles; la vista general y pantalla completa también están disponibles.

Desde el editor podés agregar o eliminar diapositivas y cambiar sus estilos. La cantidad máxima es 30. No hay guardado, exportación, carga de archivos ni restauración después de una recarga.

## Catálogo de estilos

El catálogo muestra únicamente **80 referencias a diapositivas reales** de `develop`, `presentacion/caudex`, `presentacion/caudex-anim` y `presentacion/innovacion`, incluidas las alternativas de `_unused`: `develop` aporta 21 activas y 3 alternativas, `caudex` 15, `caudex-anim` 21 activas y 3 alternativas, e `innovacion` 17. Las repeticiones entre ramas se conservan para que se pueda elegir una versión concreta; no son 80 diseños necesariamente únicos. Buscá por nombre o rama y recorré el catálogo paginado.

Las referencias mantienen el nombre de la rama y el archivo de origen. Veinte composiciones específicas ya cubren 49 de las 80 referencias: portadas, capítulos, equipo, identidad, productos, segmentos de mercado, análisis PEST y Porter, modelo Levitt, microentorno, organigrama, presencia digital, comparativas, datos y cierres. Las demás todavía usan diseños generales. Aun las composiciones específicas son adaptaciones editables, no copias pixel a pixel: algunos detalles, íconos y animaciones de origen no están migrados. La migración continúa sobre los ejemplos reales del catálogo.

## Añadir o adaptar una plantilla

El catálogo y sus campos se definen en `src/data/templates.ts`. Cada opción visible contiene un identificador, nombre, descripción, referencia de origen, composición, color de acento y campos editables. Las referencias de otras ramas se mantienen en el inventario `examplesByBranch`; sus componentes Astro originales no se cargan dinámicamente desde Git. Las definiciones auxiliares de campos no aparecen como opciones duplicadas en el catálogo.

Las composiciones y sus variantes se representan en `src/scripts/builder.ts` (`renderSlide`) y `src/styles/builder.css`. Para añadir una variante fiel:

1. Consultá el componente Astro de origen y anotá sus elementos configurables.
2. Añadí o reutilizá una definición de plantilla y sus campos en `src/data/templates.ts`.
3. Implementá el marcado editable de la variante en `renderSlide` y sus estilos en `builder.css`.
4. Confirmá que los campos persisten al cambiar estilos y que la vista previa y el modo de presentación usan el mismo render.

La página y el flujo de pantallas están en `src/pages/index.astro`; las demás reglas visuales del creador están en `src/styles/builder.css`.

## Estructura

```text
src/
├── components/slides/   # Presentaciones Astro de ejemplo y material original
├── data/templates.ts    # Catálogo, referencias y campos editables
├── pages/index.astro    # Configuración, catálogo, editor y modo presentación
├── scripts/builder.ts   # Estado temporal, selección, edición y renderizado
└── styles/builder.css   # Interfaz, composiciones y estilos adaptables
docs/
└── PLAN.md              # Estado y hoja de ruta de la migración
```

## Hoja de ruta

El estado detallado, los límites conocidos y las próximas etapas están en [`docs/PLAN.md`](docs/PLAN.md). La prioridad actual es migrar progresivamente los ejemplos a variantes visuales fieles y editables; luego completar las herramientas de organización, accesibilidad y validación descritas allí.
