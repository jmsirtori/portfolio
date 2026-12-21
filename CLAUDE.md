# Portfolio — Juan Manuel Sirtori Cortina

Portafolio de UX para aplicar a co-ops en 2027, con foco en entretenimiento.

## Objetivo y fechas
- **Objetivo actual (desde 21 dic 2026):** empezar a aplicar a co-ops en **enero 2027** con un portafolio que tenga al menos **un case study visible y de buena calidad**. Calidad antes que cantidad.
- **Nuevo case study (principal):** Watch Party (UofT INF1611, sep–dic 2026), contenido en `content/watch-party-case-study.md`. Imágenes en `public/images/watch-party/` (.webp). Video `peek-flow.mp4` listo. Quedan dos comentarios `VERIFY`.
- **Visibilidad (21 dic 2026):** Watch Party es el único caso visible. Ignitia y Toronto Bike Repair están ocultos con `SHOW_DRAFT_CASES = false` en `src/App.jsx` (no se renderizan sus carpetas y `/#ignitia` no abre). Tagline del header y meta/OG ya hablan de Watch Party.
- **Historial:** el target original era EA SPORTS FC Quality Designer Co-op (aplicación 14 nov 2026). Juan fue rechazado. El gap de game dev sigue: Global Game Jam (enero 2027).

## Stack
- React + Vite (oxlint para lint).
- `React.lazy()` para cargar los case studies.
- Carpetas = `<button>` semántico.
- Deploy: Vercel → `juansirtori.vercel.app`.
- Repo: https://github.com/jmsirtori/portfolio (rama `main`).

Comandos: `npm run dev` · `npm run build` · `npm run lint` · `npm run preview`

## Estructura
- `src/App.jsx` — shell principal (explorador de archivos).
- `src/components/FolderCard.jsx` — carpeta de proyecto (abierta / locked).
- `src/components/PreviouslyAt.jsx` — ventana `background.txt`: fila "Previously at" + fila "Education".
- `src/components/TitleBar.jsx` — title bar estilo Win95 (controles a la derecha; solo ✕ es funcional, ≥24px).
- `src/components/Icons.jsx` — íconos pixel-art SVG (folder, lock, hourglass). No usar emojis como íconos.
- `public/og-image.png` — imagen de link preview 1200×630.
- `src/cases/CaseWindow.jsx` — ventana modal compartida por todos los casos (focus trap, Escape, scroll lock).
- `src/cases/markdown.js` — `mdToHtml()` y `parseCaseFile()`: frontmatter + markdown + componentes (`<Stat>`, `<BeforeAfter>`, `<SpoilerBlur>`, `<Callout>`, `<small>`). Los comentarios HTML son notas internas y nunca se publican.
- `src/cases/blocks.jsx` + `blocks.css` — componentes reutilizables (Stat, BeforeAfter, Gallery, Video, SpoilerBlur, Callout, FinePrint), con tema vía variables `--case-*`.
- `src/cases/WatchParty.jsx` + `watch-party.css` — caso Watch Party con tema "Comic Multiverse" (solo dentro del caso). Deep link: `/#watch-party`. Imágenes en `public/images/watch-party/`; si falta una, se muestra "Image coming".
- `src/cases/Ignitia.jsx` — case study de Ignitia. Deep link: `/#ignitia` (Back del navegador lo cierra).
- `content/*.xlsx` — datos crudos de investigación, en `.gitignore` (tienen datos de participantes). Nunca subirlos.

## Concepto visual
Explorador de archivos retro 90s/2000s, **solo en el shell**. El contenido de cada case study va limpio y legible.

Metáfora: Windows 95 (azul `#000080`, gris `#c0c0c0`, botones `_ □ ✕` a la derecha). Mono: `ui-monospace`/Cascadia/Consolas. Texto mínimo 12px.

Las 4 reglas CSS del shell:
1. Border sólido.
2. `box-shadow` sin blur.
3. Fuente monospace en etiquetas.
4. Fondo gris claro.

## Scope V1
- **Ignitia SEO Auditor**: case study completo.
- **Toronto Bike Repair**: carpeta locked, "In Progress".
- **Barra "Previously at"**: Universal Pictures, PepsiCo, Ignitia.
- **Education**: Tecnológico de Monterrey, University of Toronto.

### Entregable del viernes 14 nov
Shell desplegado con:
- Nombre.
- Barra "Previously at".
- Carpeta Ignitia: "In Progress — Full case study by Dec 5".
- Carpeta Toronto: locked.

### Case study de Ignitia (8 secciones)
Problem → Who It's For → Key Design Decisions → Building It → Testing → What I Learned → What's Next → Reflection

- **Testing:** Juan es el único usuario. Se presenta como "Self-testing & iteration in production".
- **Sin sección de Results:** se reemplazó por "What I Learned", para no inventar métricas.
- **Demo:** video de 60-90s con captions, con Ignitia auditando su propio sitio. Se graba después del viernes.
- **Fuente del contenido:** el chat de Claude donde se desarrolló la app.

### Contexto de Ignitia (para el case study)
Micro-consultoría de performance digital de Juan (getignitia.com). Tiene 3 piezas:
1. **Landing:** HTML plano en Netlify.
2. **Herramienta pública `/audit`:** lead magnet. Usa Claude Haiku con web search, da el Digital Presence Score (1 a 10) y muestra 2 problemas. Los leads se guardan en Notion.
3. **App interna `flow-auditor.vercel.app`:** React + Vite + Supabase + Claude Sonnet. Incluye historial de clientes, re-auditorías comparativas, reporte de 4 secciones, 5 quick wins, PageSpeed Insights y vista de costos. Solo en español (lo bilingüe ES/EN es el sitio web de Ignitia, no la herramienta).

**Nombre del score:** "Digital Presence Score", 1 = muy débil, 10 = excelente. Es el mismo score en la herramienta pública y en la interna; no usar "friction score".

Marca: fondo `#060a10`, naranja `#FF4500`, estética terminal, todo en mayúsculas.

## V2 (futuro)
Escritorio completo con ventanas, posiblemente con tipografía Art Deco.

## Reglas del proyecto
- **Contenido antes que código.**
- **Accesibilidad:** Lighthouse 90+ y navegación completa con teclado.
- **Cero métricas inventadas.**
- **Nada de datos de clientes sin permiso.**
- **Proyectos end-to-end:** se muestra el proceso completo; no hace falta que el producto esté lanzado.
- Comunicación con Juan en español; el contenido del portafolio va en inglés.
