# 🐙 GitHub desde CERO — Tutorial para principiantes

¿Qué es GitHub? Es como una "nube" (parecido a Google Drive) pero para guardar el
código de tu sitio web. Netlify se conecta a esa nube y cada vez que subes cambios,
tu sitio se actualiza solo.

> 🎯 Objetivo: subir tu proyecto a GitHub y conectarlo con Netlify.
> ⏱️ Tiempo: 20–30 minutos la primera vez.

---

## 🟢 OPCIÓN A: La forma MÁS FÁCIL (sin comandos, con la app de escritorio)

Esta es la opción recomendada si nunca has usado GitHub. Usaremos una aplicación
con botones, sin escribir comandos raros.

### Paso 1 — Crear tu cuenta de GitHub
1. Entra a 👉 **https://github.com**
2. Haz clic en **"Sign up"** (Registrarse).
3. Escribe tu correo, una contraseña y un nombre de usuario.
4. Confirma tu correo (te llegará un código o un enlace).
5. ✅ Ya tienes cuenta de GitHub.

### Paso 2 — Instalar GitHub Desktop (la app con botones)
1. Entra a 👉 **https://desktop.github.com**
2. Descarga **GitHub Desktop** e instálalo.
3. Ábrelo e inicia sesión con la cuenta que creaste en el Paso 1.

### Paso 3 — Subir tu proyecto
1. En GitHub Desktop, ve a: **File → Add Local Repository**
   (Archivo → Agregar repositorio local).
2. Haz clic en **"Choose..."** y selecciona la carpeta de tu proyecto PRAXIS.
3. Si te dice *"this directory does not appear to be a Git repository"*,
   haz clic en el enlace azul **"create a repository"** (crear un repositorio).
4. Deja el nombre como está y haz clic en **"Create Repository"**.
5. Verás una lista de archivos a la izquierda. Abajo escribe un texto corto en
   "Summary", por ejemplo: `primera version`.
6. Haz clic en el botón azul **"Commit to main"** (guardar cambios).
7. Arriba, haz clic en **"Publish repository"** (Publicar repositorio).
8. **IMPORTANTE:** desmarca la casilla *"Keep this code private"* si quieres que
   sea público, o déjala marcada para mantenerlo privado (ambas funcionan con Netlify).
9. Haz clic en **"Publish repository"**.
10. 🎉 ¡Listo! Tu código ya está en GitHub.

### Paso 4 — Conectar GitHub con Netlify
1. Entra a 👉 **https://app.netlify.com** e inicia sesión.
2. Haz clic en **"Add new site"** → **"Import an existing project"**.
3. Elige **"Deploy with GitHub"** (Conectar con GitHub).
4. Autoriza a Netlify a acceder a tu GitHub (te pedirá permiso, acepta).
5. Selecciona tu repositorio de PRAXIS de la lista.
6. En la configuración de build, escribe EXACTAMENTE:
   - **Build command:**  `npm run build`
   - **Publish directory:**  `dist`
7. Haz clic en **"Deploy site"** (Publicar sitio).
8. Espera 1–2 minutos hasta que aparezca **"Published"** en verde. ✅
9. 🎉 ¡Tu sitio está en internet Y conectado a GitHub!

### Paso 5 — Cómo actualizar el sitio en el futuro
Cada vez que cambies algo en tu proyecto:
1. Abre **GitHub Desktop**.
2. Verás los archivos que cambiaron.
3. Escribe un texto corto en "Summary" (ej. `cambié el teléfono`).
4. Clic en **"Commit to main"**.
5. Clic en **"Push origin"** (arriba).
6. ⏳ Netlify detecta el cambio y **reconstruye el sitio solo**.
7. En 1–2 minutos verás "Published" en verde. ✅

> 💡 Ya NO tendrás que arrastrar carpetas nunca más. Solo Commit → Push y listo.

---

## 🟡 OPCIÓN B: Arrastrar la carpeta (SIN GitHub) — más simple pero limitada

Si por ahora NO quieres complicarte con GitHub, puedes seguir arrastrando la
carpeta `dist` a Netlify como antes.

⚠️ PERO ojo: con este método, el **formulario de contacto NO funcionará bien**,
porque Netlify Forms necesita detectar el formulario, y a veces con arrastrar no lo
hace. Por eso, **para que el formulario funcione, se recomienda la Opción A (GitHub).**

Pasos rápidos de la Opción B:
1. Corre `npm run build` en tu computadora.
2. Entra a Netlify → tu sitio → pestaña **"Deploys"**.
3. Arrastra la carpeta **`dist`** a la zona de "Drag and drop".
4. Espera a "Published" en verde. ✅

---

## 🆘 Preguntas frecuentes

**¿GitHub tiene costo?**
No. Crear cuenta y subir proyectos es gratis.

**¿Mi código será visible para todos?**
Solo si eliges "público". Puedes dejarlo **privado** y Netlify igual funciona.

**¿Necesito saber programar para usar GitHub Desktop?**
No. Solo usas botones: Commit → Push. Nada de comandos.

**Me perdí en un paso...**
Dime en qué número de paso vas (ej. "estoy en el Paso 3") y te ayudo específicamente.

---

## ✅ Resumen ultra rápido (Opción A)

1. Cuenta en github.com
2. Instalar GitHub Desktop
3. Add Local Repository → Commit → Publish
4. Netlify → Import from GitHub → build `npm run build`, publish `dist`
5. Esperar "Published" ✅
6. Para actualizar: Commit → Push (¡solo eso!)

---

**¡Tú puedes!** 🙌 Con GitHub Desktop es cuestión de darle a unos botones.
