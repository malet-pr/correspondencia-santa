# La Correspondencia de Santa — Especificación (`SPEC.md`)

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web navideña en español donde cualquier persona puede escribir una carta dirigida a Santa Claus indicando su nombre y ciudad, enviarla al Polo Norte y recibir al instante una respuesta personalizada en formato de postal festiva, además de consultar las cartas recientes enviadas en la sesión activa del servidor.

El proyecto sirve como base lista para producción en **Google Cloud Run**, diseñada con una arquitectura desacoplada para evolucionar fácilmente hacia respuestas generadas por IA y almacenamiento persistente.

---

## 2. Stack técnico

- **Framework**: Next.js `16.5.1` (App Router, `output: "standalone"`, Turbopack)
- **Lenguaje**: TypeScript `^5`
- **UI y Estilos**: React `19.3.1` + Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Tipografías**: Google Fonts mediante `next/font/google` (`Plus_Jakarta_Sans` para la interfaz y `Lora` para encabezados y texto de las postales)
- **Backend**: Next.js Route Handlers (`src/app/api/carta/route.ts`)
- **Contenedor y despliegue**: Docker multi-etapa (`node:22-alpine`), escuchando en `0.0.0.0:8080`, listo para Google Cloud Run
- **Calidad de código**: ESLint `^10` (`eslint-config-next`) y verificación de tipos con `tsc --noEmit`

---

## 3. Funcionalidades

### Bienvenida y selección de Santa

La ruta `/` muestra cuatro estampillas cuadradas en una columna en teléfonos y dos columnas desde 640 px. Cada botón superpone el nombre y una frase sobre un emoji provisional. Se puede elegir con el teclado. El encabezado conserva su contenido y usa el tono más oscuro del tema.

| Identificador | Nombre | Fuente de títulos | Encabezado |
| --- | --- | --- | --- |
| clasico | Santa Clásico | Lora | Verde pino |
| sarcastico | Santa Sarcástico | Fraunces | Carbón |
| programador | Santa Programador | JetBrains Mono | Azul medianoche |
| mago | Santa Mago | Cinzel Decorative | Índigo |

Los textos y símbolos se definen en `src/lib/personalidades.ts`. Cada selector `[data-tema]` de `globals.css` configura el color oscuro, la tinta, el acento y la tipografía. La bienvenida usa el tema clásico.

La selección y el borrador viven en el estado de React. **Cambiar Santa** vuelve a la bienvenida y conserva nombre, ciudad y carta sin enviar. Al recargar se pierde el borrador y se vuelve a la bienvenida. Al cambiar de Santa se reinicia la vista de la postal y se consulta el buzón elegido.

`POST /api/carta` recibe `{ nombre, ciudad, carta, personalidad }`. Para consultar un buzón se usa, por ejemplo, `GET /api/carta?personalidad=mago`. Ambos métodos usan `clasico` si se omite la personalidad y devuelven HTTP 400 si el identificador es desconocido. Cada carta incluye su personalidad. El historial de cada Santa es compartido entre visitantes de la misma instancia del servidor.

### Formulario de envío (`FormularioCarta.tsx`)
- Panel izquierdo con diseño responsivo y estética navideña cálida de alto contraste.
- Campos obligatorios:
  - **Tu nombre** (`nombre`)
  - **Tu ciudad** (`ciudad`)
  - **Tu carta para Santa** (`carta`), con `maxLength={500}` y contador dinámico `X / 500`.
- **Sugerencias rápidas**: 4 chips interactivos (*Deseo para mi familia*, *Regalo creativo*, *Agradecimiento*, *Nochebuena mágica*) que rellenan el campo de la carta y enfocan el área de texto.
- Validación tanto en cliente como en servidor: impide envíos con campos vacíos o que superen los `500` caracteres.
- Botón **"Enviar carta al Polo Norte"** con estado de bloqueo mientras se procesa el envío.

### Postal de Santa (`BuzonNavideno.tsx`)
- Pestaña **"Postal de Santa"** en el buzón postal del panel derecho.
- Estado inicial que invita a escribir la primera carta.
- Estado de carga durante el envío: **"Los elfos están entregando tu carta..."**.
- Visualización de la respuesta en formato de postal navideña:
  - Destinatario (`nombre` y `ciudad`).
  - Matasellos rotativo del Polo Norte (`Taller del Polo Norte · Vía Aérea`, `Estafeta Real de los Elfos`, `Ruta Nocturna de Rodolfo`, `Correo Expreso del Trineo`).
  - Cuerpo cálido y festivo generado por `generarRespuesta({ nombre, ciudad, carta, personalidad })` con cinco plantillas originales para el clásico y una por cada personalidad nueva, más un detalle contextual según palabras clave de la carta.
  - Extracto con la carta original enviada y su fecha/hora.

### Cartas recientes (`BuzonNavideno.tsx` + `GET /api/carta`)
- Pestaña **"Cartas recientes"** con contador en tiempo real.
- Al elegir un Santa consulta `GET /api/carta?personalidad=…` (`cache: "no-store"`) para mostrar las cartas almacenadas en memoria en el servidor, ordenadas de la más reciente a la más antigua (máximo `50` registros en memoria).
- Al enviar una nueva carta, se agrega inmediatamente al inicio de la lista.
- Cada tarjeta de la lista muestra remitente, ciudad, fecha formateada y extracto de la carta; al hacer clic abre su postal completa en la pestaña **"Postal de Santa"**.

### Ambiente invernal y nieve sutil (`NieveFondo.tsx` + `globals.css`)
- Animación sutil de copos de nieve cayendo en el fondo (`pointer-events-none`, `aria-hidden="true"`), combinando cristales SVG y copos circulares suaves con contorno invernal.
- **Contraste del lienzo**: en la bienvenida y el tema clásico el fondo general de la página utiliza un tono pergamino/kraft invernal más oscuro (`#dfd0b8`, con pie de página en `#d5c3a7`) y encabezado verde pino (`#16422d`), logrando que los copos blancos se distingan claramente en toda la pantalla mientras las tarjetas (`#fffdf7`) resaltan en primer plano.
- **Legibilidad garantizada**: la capa de nieve (`z-10`) cae sobre los fondos del encabezado, pie de página y márgenes del lienzo, mientras el texto del encabezado, los paneles principales del formulario y la postal permanecen por encima (`z-20`) con fondos sólidos, evitando superponerse a la lectura.
- **Rendimiento en celular**: implementada 100% con CSS (`transform: translate3d`) acelerado por GPU sin bucles de JavaScript ni `<canvas>`, con una cantidad reducida de copos en pantallas móviles (`10` copos en móvil, `20` en escritorio) y detención automática de movimiento bajo `@media (prefers-reduced-motion: reduce)`.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore                  # Excluye node_modules, .next, .git, .env*, etc. del contexto Docker
├── .gcloudignore                  # Excluye node_modules, .next, .git, .env*, etc. en despliegues Cloud Run
├── .gitignore                     # Reglas estándar de Next.js + exclusión de .env*
├── Dockerfile                     # Build multi-etapa (deps -> builder -> runner) en 0.0.0.0:8080
├── SPEC.md                        # Este documento de especificación
├── eslint.config.mjs              # Configuración de ESLint
├── next.config.ts                 # Configuración de Next.js con output: "standalone"
├── package.json                   # Scripts y dependencias del proyecto
├── tsconfig.json                  # Configuración de TypeScript
├── public/                        # Recursos estáticos públicos
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts       # Endpoints GET y POST /api/carta
    │   ├── globals.css            # Estilos globales Tailwind y utilidades de postal navideña
    │   ├── layout.tsx             # RootLayout con lang="es", metadatos y fuentes Google
    │   └── page.tsx               # Selección, encabezado y borrador
    ├── components/
    │   ├── PantallaBienvenida.tsx # Selector de cuatro estampillas
    │   ├── BuzonNavideno.tsx      # Panel derecho: pestañas "Postal de Santa" y "Cartas recientes"
    │   ├── CorrespondenciaApp.tsx # Estado compartido, fetch inicial y envío del formulario
    │   ├── FormularioCarta.tsx    # Panel izquierdo: campos, chips de sugerencia y botón de envío
    │   └── NieveFondo.tsx         # Capa decorativa de nieve sutil con CSS puro detrás del contenido
    └── lib/
        ├── personalidades.ts      # Identificadores, textos y símbolos
        └── santa.ts               # Validación, plantillas, generarRespuesta() y almacén en memoria
```

---

## 5. Cómo correr en local

### Modo desarrollo

1. Instalar dependencias (si aún no están instaladas):
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir `http://localhost:3000` en el navegador.

### Verificación de tipos, linter y compilación de producción

```bash
npx tsc --noEmit
npm run lint
npm run build
```

### Probar con Docker en local (simulando Cloud Run)

```bash
docker build -t correspondencia-santa .
docker run --rm -p 8080:8080 correspondencia-santa
```

Luego abrir `http://localhost:8080`.

---

## 6. Cómo desplegar en Cloud Run

La aplicación ya cuenta con `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa que escucha en `0.0.0.0:8080` y `.gcloudignore` / `.dockerignore` configurados.

### Opción A: Despliegue directo desde código fuente (Cloud Build + Cloud Run)

Requiere tener instalado y autenticado Google Cloud CLI (`gcloud`) con un proyecto activo:

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --port 8080 \
  --allow-unauthenticated
```

*(Ajusta `--region` según tu región preferida y omite `--allow-unauthenticated` si el servicio será privado).*

### Opción B: Construir imagen con Artifact Registry / Cloud Build y desplegar

```bash
# 1. Construir y subir la imagen (ejemplo con gcr.io o Artifact Registry)
gcloud builds submit --tag REGION-docker.pkg.dev/TU_PROYECTO/TU_REPO/correspondencia-santa:latest

# 2. Desplegar el servicio en Cloud Run
gcloud run deploy correspondencia-santa \
  --image REGION-docker.pkg.dev/TU_PROYECTO/TU_REPO/correspondencia-santa:latest \
  --region REGION \
  --port 8080 \
  --allow-unauthenticated
```

---

## 7. Decisiones tomadas

1. **Respuestas prediseñadas sin IA (`src/lib/santa.ts`)**:
   - Se implementó `generarRespuesta({ nombre, ciudad, carta, personalidad })` con plantillas por personalidad y detección simple de contexto por palabras clave, evitando dependencias externas, latencia de red o credenciales de API en esta primera etapa.
   - En `src/app/api/carta/route.ts`, la llamada utiliza `await Promise.resolve(generarRespuesta(...))` para que reemplazar la función por una llamada `async` a un modelo de IA no requiera cambiar el contrato de la API ni el frontend.

2. **Almacenamiento en memoria del servidor (`globalThis.__santaBuzonCartas`)**:
   - Las cartas recientes se guardan en un mapa de arreglos por personalidad en memoria respaldado por `globalThis`, limitado a las últimas `50` cartas por Santa (`MAX_CARTAS_RECIENTES`).
   - Esto mantiene el proyecto sin base de datos externa para pruebas rápidas y demos, asumiendo que los datos se reinician cuando la instancia/contenedor se detiene o escala a cero en Cloud Run, y que distintas réplicas no comparten estado entre sí.

3. **Build `standalone` y contenedor ligero**:
   - Se activó `output: "standalone"` para empaquetar únicamente el servidor mínimo (`server.js`) y reducir el tamaño de la imagen final sobre `node:22-alpine`, ejecutando el proceso con un usuario no privilegiado (`nextjs`).

4. **Validación compartida de entrada**:
   - Tanto el cliente (`CorrespondenciaApp.tsx`) como el backend (`validarSolicitudCarta` en `src/lib/santa.ts`) comparten el límite `MAX_CARTA_CARACTERES = 500` y rechazan campos vacíos tras `.trim()`.

5. **Nieve animada con CSS puro y prioridad de legibilidad (`NieveFondo.tsx`)**:
   - Se evitó usar JavaScript por cuadro (`requestAnimationFrame` o `<canvas>`) y librerías externas para mantener el hilo principal libre y cuidar la batería en teléfonos móviles.
   - Los copos animan únicamente `transform: translate3d(...)`, se ocultan parcialmente en pantallas pequeñas, detienen su movimiento con `prefers-reduced-motion: reduce` y permanecen en una capa intermedia (`z-10`) por debajo de los paneles y textos (`z-20`) para no interferir con la lectura.
   - Se eligió un fondo pergamino más oscuro (`#dfd0b8`) en lugar de crema casi blanco para dar contraste visual a la nieve blanca también fuera del encabezado verde, manteniendo las tarjetas del formulario y buzón en `#fffdf7`.

---

## 8. Pendientes

- **Conectar un modelo de IA para las respuestas de Santa**:
  - Sustituir la lógica de plantillas en `generarRespuesta({ nombre, ciudad, carta, personalidad })` (`src/lib/santa.ts`) por una integración con un LLM (por ejemplo, Gemini a través de Vertex AI o Gemini API), manteniendo el tono navideño, controles de seguridad/moderación y manejo de fallback hacia las plantillas locales en caso de error o timeout.
  - Configurar secretos y variables de entorno de forma segura en Cloud Run (Secret Manager / `--set-env-vars`).

- **Persistencia permanente de cartas**:
  - Reemplazar el almacén en memoria (`globalThis.__santaBuzonCartas`) por una base de datos persistente compatible con múltiples instancias en Cloud Run (por ejemplo, Cloud Firestore o Cloud SQL / PostgreSQL) para conservar el historial entre reinicios y réplicas.

- **Mejoras operativas y de producto futuras**:
  - Pruebas automatizadas unitarias e integradas para `validarSolicitudCarta`, `generarRespuesta` y `/api/carta`.
  - Limitación de tasa (*rate limiting*) en `POST /api/carta` y moderación de contenido antes de publicar en "Cartas recientes".
