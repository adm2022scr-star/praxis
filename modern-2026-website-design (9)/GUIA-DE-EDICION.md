# 📝 Guía de Edición — Sitio Web PRAXIS

Esta guía te explica **paso a paso** cómo editar tú mismo/a los textos, contactos e imágenes de tu sitio web, sin ser programador/a.

---

## 🧰 1. Lo que necesitas (una sola vez)

1. **Un editor de código** → Descarga **Visual Studio Code** (gratis): https://code.visualstudio.com
2. **Node.js** (para ver los cambios y generar el sitio) → Descarga la versión "LTS": https://nodejs.org
3. Los archivos de este proyecto en tu computadora.

---

## ▶️ 2. Cómo abrir el proyecto y ver los cambios en vivo

1. Abre **Visual Studio Code**.
2. Ve a `Archivo → Abrir carpeta` y selecciona la carpeta del proyecto.
3. Abre la terminal en VS Code: menú `Terminal → Nueva terminal`.
4. La primera vez, escribe y presiona Enter:
   ```
   npm install
   ```
5. Para ver el sitio mientras editas (se actualiza solo al guardar):
   ```
   npm run dev
   ```
   Aparecerá una dirección como `http://localhost:5173`. Ábrela en tu navegador.
6. Cuando termines de editar, para generar el sitio final listo para subir:
   ```
   npm run build
   ```
   Esto crea la carpeta `dist/` con tu sitio terminado.

---

## ✍️ 3. Reglas de oro para editar textos

- Los textos que puedes cambiar están **entre comillas** `"así"` o entre etiquetas `>así<`.
- **NO borres** las comillas, comas, llaves `{ }`, corchetes `[ ]` ni los símbolos raros.
- Solo cambia el texto en español. **Guarda** con `Ctrl+S` (o `Cmd+S` en Mac).
- Si algo se rompe, presiona `Ctrl+Z` para deshacer.
- Consejo: cambia **una cosa a la vez** y revisa que el sitio siga viéndose bien.

---

## 📂 4. Qué se edita en cada archivo

Todos los archivos están en la carpeta **`src/components/`**.

### 🔹 Hero (título principal) → `src/components/Hero.tsx`

El título grande de arriba. Busca estas líneas y cambia el texto:
```
PLANIFICAMOS HOY,
<br />
<span className="text-gold-500">TRANSFORMAMOS</span>
<br />
MAÑANA
```
👉 Lo que está dentro de `<span className="text-gold-500">...</span>` sale en **dorado**.

El párrafo de descripción:
```
Consultoría especializada para gobiernos y municipios que buscan eficiencia,
transparencia y mejores resultados para su comunidad.
```

Los botones (cambia solo el texto, deja el `href`):
```
Nuestros servicios
...
Conoce más
```

---

### 🔹 Servicios (los 6 recuadros) → `src/components/Services.tsx`

Arriba del archivo verás una lista. Cada servicio tiene 3 partes:
```
{
  icon: "📋",
  title: "Planes de Desarrollo Municipal",
  desc: "Elaboración de planes estratégicos alineados a las necesidades de tu municipio.",
},
```
- `icon` → el emoji/ícono (puedes copiar otro emoji)
- `title` → el nombre del servicio
- `desc` → la descripción

Para **agregar** un servicio, copia un bloque completo (desde `{` hasta `},`) y pégalo dentro de los corchetes. Para **quitar** uno, borra su bloque completo.

---

### 🔹 Clientes (municipios) → `src/components/Clients.tsx`

Arriba verás la lista de gobiernos:
```
{ name: "Zapopan", sub: "Gobierno de" },
```
- `name` → el nombre del municipio
- `sub` → el texto pequeño de arriba (déjalo en `""` si no quieres)

---

### 🔹 Testimonios y Artículos → `src/components/TestimonialsNews.tsx`

**Testimonios** (arriba del archivo):
```
{
  quote: "Praxis nos ayudó a estructurar nuestro plan...",
  name: "María Gómez",
  role: "Presidenta Municipal de Zapopan",
},
```
- `quote` → lo que dijo el cliente
- `name` → nombre de la persona
- `role` → su cargo

**Artículos / Noticias:**
```
{
  img: "/images/article-1.jpg",
  title: "¿Qué es un Plan de Desarrollo Municipal y por qué es clave?",
  date: "Junio 5, 2024",
  tag: "Planificación",
  excerpt: "Conoce los elementos esenciales...",
},
```

---

### 🔹 Contacto, dirección y teléfono → `src/components/Footer.tsx`

Busca la sección "Contacto". Cambia estos datos:
```
33 1234 5678                    ← teléfono
hola@praxiscm.com               ← correo
Av. Vallarta 3233, Col. ...     ← dirección
Lunes a Viernes 9:00 - 18:00 hrs ← horario
```

⚠️ **Importante:** si cambias el teléfono o correo, cambia también el enlace:
- `href="tel:+525512345678"` → pon tu número real sin espacios (ej. `tel:+523399998888`)
- `href="mailto:hola@praxiscm.com"` → pon tu correo real

---

## 🖼️ 5. Cómo cambiar imágenes

Las imágenes están en la carpeta **`public/images/`**:
- `hero-city.jpg` → imagen grande del inicio (la ciudad)
- `article-1.jpg` y `article-2.jpg` → imágenes de los artículos

Para cambiar una imagen:
1. Prepara tu nueva imagen (formato `.jpg`).
2. Ponle **exactamente el mismo nombre** que la que quieres reemplazar.
3. Reemplaza el archivo dentro de `public/images/`.

Así no tienes que tocar código. (Consejo: usa imágenes horizontales y ligeras, menos de 500 KB, para que el sitio cargue rápido.)

---

## 🎨 6. Los colores de la marca

Si algún día quieres cambiar los colores, están definidos en `src/index.css`:
- **Dorado:** `--color-gold-500: #c69a3f;`
- **Azul marino:** `--color-navy-900: #101a2f;`

Cambia el código de color (por ejemplo `#c69a3f`) por otro y todo el sitio se actualiza.

---

## 🚀 7. Subir el sitio a internet

1. Ejecuta `npm run build` en la terminal.
2. Se genera la carpeta `dist/` con el archivo `index.html`.
3. Sube esa carpeta a un hosting gratuito como:
   - **Netlify** (https://netlify.com) → arrastra la carpeta `dist` y listo.
   - **Vercel** (https://vercel.com)
4. Conecta tu dominio (ej. `www.praxiscm.com`) desde el panel del hosting.

---

## ❓ 8. Si algo sale mal

- Presiona `Ctrl+Z` varias veces para deshacer.
- Revisa que no hayas borrado una comilla `"` o una coma `,`.
- Si ves texto en rojo en VS Code, ahí está el error (normalmente falta una comilla o coma).
- Si de plano se complica, siempre puedes pedirme el cambio y yo lo hago.

---

**¡Listo!** Con esta guía puedes mantener tu sitio actualizado por tu cuenta. 🙌
