# 🚀 Tutorial COMPLETO para principiantes: Cómo subir tu sitio PRAXIS a internet

Este tutorial te lleva de la mano, **desde cero**, hasta ver tu sitio web funcionando en internet.
No necesitas experiencia previa. Sigue cada paso en orden. 👇

> ⏱️ Tiempo estimado: 30–45 minutos la primera vez.

---

## 📋 RESUMEN de lo que vamos a hacer

1. Instalar 2 programas gratis en tu computadora
2. Preparar el proyecto (una sola vez)
3. Generar tu sitio (la carpeta que se sube)
4. Crear una cuenta gratis en Netlify
5. Subir el sitio arrastrando una carpeta
6. (Opcional) Conectar tu dominio propio (www.praxiscm.com)

---

# 🟦 PARTE 1: Instalar los programas necesarios (una sola vez)

## Paso 1.1 — Instalar Node.js

Node.js es lo que permite "construir" tu sitio.

1. Entra a 👉 **https://nodejs.org**
2. Verás dos botones. Haz clic en el que dice **"LTS"** (es la versión estable recomendada).
3. Se descargará un archivo instalador.
4. Ábrelo y dale **"Siguiente / Next"** a todo hasta que diga **"Finalizar / Finish"**.
5. ✅ Listo. No hace falta configurar nada.

**¿Cómo sé que se instaló bien?**
- En Windows: abre el menú inicio, escribe `cmd` y ábrelo.
- En Mac: abre la app **Terminal**.
- Escribe esto y presiona Enter:
  ```
  node -v
  ```
- Si aparece algo como `v20.11.0`, ¡funcionó! 🎉

---

## Paso 1.2 — Instalar Visual Studio Code (el editor)

1. Entra a 👉 **https://code.visualstudio.com**
2. Haz clic en el botón grande de descarga (detecta tu sistema solo).
3. Instálalo dándole "Siguiente" a todo.
4. Ábrelo. Es donde verás y editarás los archivos de tu sitio.

---

# 🟩 PARTE 2: Preparar tu proyecto (una sola vez)

## Paso 2.1 — Tener la carpeta del proyecto

Asegúrate de tener la carpeta completa de tu proyecto PRAXIS guardada en tu computadora
(por ejemplo, en el Escritorio o en Documentos).

Debe contener carpetas como `src`, `public` y archivos como `package.json`.

## Paso 2.2 — Abrir el proyecto en VS Code

1. Abre **Visual Studio Code**.
2. Arriba ve a: `Archivo (File) → Abrir carpeta (Open Folder)`.
3. Busca y selecciona la carpeta de tu proyecto PRAXIS.
4. Ahora verás todos los archivos a la izquierda.

## Paso 2.3 — Abrir la terminal dentro de VS Code

1. En el menú de arriba: `Terminal → Nueva terminal (New Terminal)`.
2. Aparecerá una ventana negra en la parte de abajo. Ahí escribiremos comandos.

## Paso 2.4 — Instalar los componentes del proyecto

En esa terminal, escribe exactamente esto y presiona **Enter**:

```
npm install
```

- Esto descarga las piezas que tu sitio necesita.
- Tardará 1–2 minutos. Verás texto moviéndose. **Es normal.**
- Cuando termine y vuelva a aparecer el cursor, ya está. ✅

> ⚠️ Este paso solo se hace **la primera vez** (o si cambias de computadora).

---

# 🟨 PARTE 3: Generar tu sitio (la carpeta que subiremos)

## Paso 3.1 — Construir el sitio

En la misma terminal, escribe y presiona **Enter**:

```
npm run build
```

- Esto crea una carpeta nueva llamada **`dist`**.
- Dentro está tu sitio terminado, listo para internet.
- Cuando termine, verás un mensaje tipo `built in ...`. ✅

> 💡 Cada vez que hagas cambios al sitio, repite este paso para generar la versión nueva.

## Paso 3.2 — Encontrar la carpeta `dist`

- En la lista de archivos a la izquierda de VS Code, aparecerá la carpeta **`dist`**.
- Esa es la carpeta que vas a subir a internet. Ella contiene un archivo `index.html`.

---

# 🟧 PARTE 4: Crear cuenta en Netlify (gratis)

## Paso 4.1 — Registrarte

1. Entra a 👉 **https://www.netlify.com**
2. Haz clic en **"Sign up"** (Registrarse).
3. Puedes registrarte con tu correo o con tu cuenta de Google (lo más rápido).
4. Confirma tu correo si te lo pide.

> ✅ El plan gratuito de Netlify es más que suficiente para este sitio.

---

# 🟥 PARTE 5: Subir tu sitio (¡la parte fácil!)

## Método ARRASTRAR Y SOLTAR (el más simple para principiantes)

1. Ya con tu sesión iniciada en Netlify, busca la sección **"Sites"** (Sitios).
2. Verás un recuadro que dice algo como:
   **"Drag and drop your site output folder here"**
   (Arrastra y suelta aquí la carpeta de tu sitio).
3. Abre el explorador de archivos de tu computadora y busca la carpeta **`dist`** de tu proyecto.
4. **Arrastra la carpeta `dist`** completa y suéltala dentro de ese recuadro en Netlify.
5. Espera unos segundos... ⏳
6. 🎉 ¡Listo! Netlify te dará una dirección como:
   `https://nombre-raro-12345.netlify.app`
7. Haz clic en esa dirección y **verás tu sitio funcionando en internet.**

> 💡 Ese "nombre raro" lo puedes cambiar después en:
> `Site settings → Change site name` (por ejemplo a `praxis-consultoria`).

---

# 🌐 PARTE 6 (Opcional): Conectar tu dominio propio

Si compraste un dominio como `www.praxiscm.com` (en GoDaddy, Namecheap, etc.):

1. En Netlify, entra a tu sitio → **"Domain settings"** (Configuración de dominio).
2. Haz clic en **"Add a domain"** (Agregar un dominio).
3. Escribe tu dominio: `praxiscm.com` y sigue las instrucciones.
4. Netlify te dará unos datos (llamados **DNS**) que debes copiar en el panel
   de donde compraste tu dominio.
5. Puede tardar unas horas en activarse. ✅ Netlify incluye el candadito de
   seguridad (HTTPS) gratis automáticamente.

> Si esta parte se complica, puedo darte instrucciones específicas según dónde compraste tu dominio.

---

# 🔄 ¿CÓMO ACTUALIZO EL SITIO DESPUÉS?

Cada vez que quieras cambiar algo (un texto, una imagen, etc.):

1. Haces el cambio en VS Code y guardas (`Ctrl+S`).
2. En la terminal escribes: `npm run build`
3. Vuelves a Netlify → tu sitio → pestaña **"Deploys"**.
4. Arrastras de nuevo la carpeta **`dist`** actualizada.
5. En segundos tu sitio queda actualizado. ✅

> 💡 **Truco pro (para más adelante):** si conectas tu proyecto a GitHub,
> Netlify actualiza el sitio SOLO cada vez que guardas cambios. Pero eso
> es un paso más avanzado; el método de arrastrar la carpeta funciona perfecto.

---

# 👀 VER EL SITIO EN TU COMPUTADORA ANTES DE SUBIRLO

Si quieres ver cómo va quedando mientras editas (sin subirlo):

1. En la terminal escribe: `npm run dev`
2. Aparecerá una dirección como `http://localhost:5173`
3. Ábrela en tu navegador. Cada vez que guardes un archivo, se actualiza solo.
4. Para detenerlo, en la terminal presiona `Ctrl + C`.

---

# 🆘 PROBLEMAS COMUNES Y SOLUCIONES

| Problema | Solución |
|----------|----------|
| "npm no se reconoce como comando" | No se instaló Node.js. Repite la Parte 1 y reinicia la computadora. |
| El comando `npm install` da errores | Revisa tu conexión a internet e intenta de nuevo. |
| No encuentro la carpeta `dist` | Asegúrate de haber corrido `npm run build` primero. |
| El sitio se ve raro en Netlify | Asegúrate de subir la carpeta `dist`, NO todo el proyecto. |
| Cambié algo y no se ve | ¿Corriste `npm run build` y volviste a subir `dist`? |

---

# ✅ CHECKLIST RÁPIDO

- [ ] Instalé Node.js
- [ ] Instalé VS Code
- [ ] Abrí el proyecto en VS Code
- [ ] Corrí `npm install` (una vez)
- [ ] Corrí `npm run build`
- [ ] Creé cuenta en Netlify
- [ ] Arrastré la carpeta `dist` a Netlify
- [ ] ¡Mi sitio está en internet! 🎉

---

**¡Felicidades!** Con esto tu sitio PRAXIS estará publicado en internet.
Si te atoras en cualquier paso, avísame en qué número vas y te ayudo. 😊
