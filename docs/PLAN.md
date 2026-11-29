# Plan de evolución de Deck

## Objetivo

Convertir Deck, actualmente una colección de presentaciones Astro/Reveal.js, en un creador de presentaciones web sin cuentas ni backend. La persona crea un proyecto temporal, elige la cantidad de diapositivas, asigna un estilo a cada una, edita los textos e imágenes y presenta el resultado en el navegador.

La prioridad es reutilizar los ejemplos ya existentes en este repositorio y en las ramas de presentaciones, migrándolos gradualmente a plantillas visualmente fieles y editables. El estado del proyecto no debe persistir después de cerrar la sesión del navegador.

## Estado actual

### Hecho

- La ruta principal (`src/pages/index.astro`) muestra un flujo de creación, selección de estilos, edición y presentación; ya no carga la presentación fija anterior.
- Se puede crear un proyecto con nombre y entre 1 y 30 diapositivas. Desde el editor se pueden agregar o eliminar diapositivas, sin bajar de una.
- Cada diapositiva puede elegir una plantilla individualmente. Hay búsqueda y paginación del catálogo: ocho resultados por página, en una cuadrícula de dos columnas por cuatro filas en pantallas amplias.
- El catálogo contiene 10 estilos iniciales y 80 referencias a diapositivas de `develop`, `presentacion/caudex`, `presentacion/caudex-anim` y `presentacion/innovacion`. También se incluyen las diapositivas ubicadas en `_unused`.
- Las referencias del catálogo son seleccionables y se identifican con su rama y archivo de origen. Sus diseños se asignan por ahora a ocho composiciones editables generales: portada, editorial, tarjetas, dato, cita, imagen, separador y cierre. **No son todavía reproducciones fieles de cada componente Astro original.**
- El editor genera sus campos según la composición, permite editar textos y usar enlaces de imagen, y muestra una vista previa en vivo. Los datos se mantienen en memoria; no se usa `localStorage`, `sessionStorage`, cuentas ni servidor de persistencia.
- Se puede asignar estilos al azar para todo el proyecto conservando la cantidad y el contenido: portada al inicio, cierre o idea de conclusión al final y composiciones variadas para el desarrollo. El azar alterna los tipos de composición para evitar repeticiones consecutivas cuando hay opciones.
- El modo de presentación ocupa la pantalla y ofrece anterior/siguiente, puntos navegables, vista general, pantalla completa y regreso al editor. También admite teclado, rueda del mouse y gestos horizontales táctiles. El nombre del proyecto se muestra centrado.
- La presentación y el catálogo tienen estilos adaptables a pantallas chicas.

### Límites conocidos

- Las 80 referencias son un inventario seleccionable, no 80 migraciones visuales completas. Muchas comparten una composición genérica, aunque sus componentes originales tengan estructuras o detalles visuales diferentes.
- El proyecto se borra al recargar la página además de al cerrar la pestaña, porque el estado solo existe en memoria. Esto evita persistencia, pero no conserva el trabajo durante una recarga accidental.
- Las imágenes se usan mediante URL; no se suben archivos.
- No hay guardado, exportación a HTML/PDF, colaboración ni cuentas. La salida actual es la presentación en el navegador.
- No se ha ejecutado un build ni una suite automatizada en esta etapa.

## Próximas etapas

### 1. Migrar fielmente las plantillas

Prioridad principal. Comparar las diapositivas de origen entre ramas y agrupar las que compartan realmente una composición; conservar como variantes las que aporten diferencias visuales útiles. Para cada diseño que se migre:

- definir qué partes visuales y campos son configurables;
- implementar un renderizador editable que reproduzca la composición, jerarquía, color, imagen y detalles importantes del ejemplo;
- mantener la referencia a la rama y al archivo fuente;
- verificar que editar los campos actualice tanto la vista previa como el modo de presentación.

Conviene empezar por los patrones más reutilizables (portada, texto con imagen, tarjetas, dato destacado, separador y cierre) y después incorporar diseños más específicos, como gráficos, organigramas o diagramas. No hace falta convertir cada archivo repetido en una plantilla independiente si representa el mismo diseño.

### 2. Mejorar la selección y edición

- Clasificar y filtrar el catálogo por tipo de contenido, estilo y procedencia, además de la búsqueda actual.
- Usar miniaturas más representativas de cada diseño migrado.
- Permitir reordenar y duplicar diapositivas sin perder texto ni enlaces.
- Validar los campos requeridos y mostrar claramente errores de URL o imágenes que no cargan.
- Mantener la selección aleatoria con roles narrativos: apertura, desarrollo y conclusión; permitir cambiar manualmente cualquier resultado.

### 3. Completar la experiencia de presentación

- Revisar legibilidad, ajuste de contenido y recorte de imágenes en distintos tamaños de pantalla.
- Confirmar que overview, teclado, rueda, tacto y pantalla completa mantengan el índice correcto al editar, agregar o borrar diapositivas.
- Añadir soporte para preferencias de movimiento reducido y reforzar los estados accesibles de los controles.

### 4. Acordar el ciclo de vida temporal

La versión actual pierde el proyecto también al recargar. Mantener el comportamiento sin persistencia como opción predeterminada. Si se decide que una recarga no deba borrar el proyecto, evaluar `sessionStorage` —que vive por pestaña y normalmente se elimina al cerrarla— y documentar esa diferencia. No introducir almacenamiento permanente ni backend sin cambiar explícitamente el alcance.

### 5. Validación y documentación de uso

- Añadir pruebas focalizadas para la asignación aleatoria (portada/cierre), paginación y cambios de plantilla que deben conservar el contenido.
- Cuando corresponda ejecutar validaciones, probar flujo completo, diseño responsivo, compilación y consola del navegador.
- Actualizar el README para explicar el creador, las plantillas, el estado temporal y cómo añadir una nueva plantilla editable.

## Criterios para considerar completa la migración

- Los estilos seleccionables reflejan diseños reales del catálogo y no solo ocho composiciones genéricas.
- Cada plantilla expone únicamente los campos que necesita y permite editarlos sin perder datos al cambiar de estilo.
- La portada, las diapositivas intermedias y el cierre se pueden combinar en cualquier orden y se presentan correctamente.
- El proyecto sigue funcionando sin cuentas ni persistencia permanente, y el comportamiento al recargar está claramente definido.
- La navegación y edición son utilizables con mouse, teclado y pantallas táctiles.
