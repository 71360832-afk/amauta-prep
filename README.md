# Academia Amauta Prep — Sitio Web Oficial (Proyecto Académico)

Sitio web estático de 7 páginas desarrollado para **Academia Amauta Prep** (rubro de preparación preuniversitaria en Trujillo, La Libertad), como proyecto final del curso **Desarrollo de Aplicaciones Web I**.

> **Nota académica:** La empresa, precios, horarios, plana docente, cifras y testimonios presentados en este sitio son ficticios y fueron elaborados exclusivamente con fines educativos.

---

## Estructura del sitio (7 páginas)

1. `index.html`: Página de inicio con hero banner, categorías de ciclos, cifras referenciales rotuladas y **Test Diagnóstico de 5 preguntas**.
2. `nosotros.html`: Historia institucional, metodología en 3 pilares, plana docente ficticia y sección de créditos.
3. `catalogo.html`: Oferta académica de 12 programas cargados dinámicamente desde `data/productos.json` con filtros por categoría y turno.
4. `galeria.html`: Mosaico en CSS Grid con 8 ilustraciones de referencia y visor **Lightbox** accesible con teclado (`Esc`).
5. `testimonios.html`: Carrusel interactivo de 4 opiniones rotuladas como *testimonio de ejemplo (ficticio)*.
6. `faq.html`: Acordeón accesible con las 6 preguntas frecuentes sobre matrícula, horarios, simulacros, becas, cuotas y asesoría vocacional.
7. `contacto.html`: Formulario de pre-matrícula con 8 campos, validaciones nativas y con expresiones regulares en JavaScript, mapa de ubicación y enlace de WhatsApp.

---

## Tecnologías y estándares aplicados

- **HTML5 semántico:** Etiquetas `header`, `nav`, `main`, `section`, `article` y `footer`, con un único `<h1>` por página y atributos `alt` descriptivos.
- **CSS3 y Bootstrap 5:** Variables CSS con la paleta oficial (`#1E3A8A`, `#C2540A`, `#F5C518`, `#F4F7FC`, `#14213D`), tipografías *Poppins* y *Source Sans 3*, Flexbox, CSS Grid y diseño *mobile-first* (`320px`, `768px`, `1024px`).
- **JavaScript Vanilla (ES6+):** Consumo asíncrono mediante `fetch()` para `data/productos.json` y `data/test.json`, funciones puras desacopladas del DOM para el cálculo de puntaje y recomendación de ciclo, validación con expresiones regulares y manejo de eventos de teclado.
- **SEO y Accesibilidad:** Metaetiquetas personalizadas, `sitemap.xml`, `robots.txt`, contraste WCAG >= 4.5:1 y atributos ARIA.

---

## Declaración de uso ético de Inteligencia Artificial (Requisito R13)

En cumplimiento con las normas de integridad académica del curso, se declara el uso de asistentes de Inteligencia Artificial (Gemini) como herramienta de apoyo técnico durante el desarrollo del proyecto:

- **Qué partes se apoyaron con IA:** Generación de descripciones académicas y textos alternativos (`alt`) para los 12 ítems de `data/productos.json`, redacción de las 5 preguntas de conocimientos generales en `data/test.json`, y estructuración base de hojas de estilo y validaciones con expresiones regulares.
- **Qué se verificó y corrigió manualmente:**
  1. Se verificó que los 12 precios, categorías y turnos coincidieran exactamente con la ficha asignada de *Academia Amauta Prep*.
  2. Se revisaron y probaron las respuestas correctas (`correcta`) de cada pregunta en `test.json` y el flujo de autorrelleno hacia `contacto.html`.
  3. Se comprobó que todos los testimonios, cifras y perfiles docentes estuvieran explícitamente rotulados como **ficticios / de ejemplo**, eliminando cualquier afirmación no verificable.
  4. Se auditó el código HTML5, el contraste de colores WCAG y la navegación por teclado en escritorio y móvil.

---

## Créditos de recursos visuales

- Las ilustraciones vectoriales SVG utilizadas en `galeria.html` fueron creadas como gráficos de referencia propios para este proyecto académico, evitando el uso de fotografías reales de personas o marcas registradas.