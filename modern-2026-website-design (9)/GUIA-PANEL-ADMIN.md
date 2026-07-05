# 🎛️ Guía del Panel de Administración (Decap CMS)

Tu sitio ahora tiene un **panel de administración visual** para editar textos e imágenes
con clics, ¡sin tocar código! Es lo más parecido a WordPress.

Una vez publicado, entrarás a:  **`https://tu-sitio.com/admin/`**

---

## ✅ ¿Qué puedes editar desde el panel?

- 🏠 **Página de Inicio**: título principal, descripción, imagen, servicios, estadísticas, clientes, testimonios y artículos.
- 👥 **Página Nosotros**: historia, misión, visión, valores y equipo.
- 🛠️ **Página Servicios**: los 8 servicios y el proceso.
- ⚙️ **Datos Generales**: teléfono, correo, dirección, horario y redes sociales.

Todo se edita con formularios sencillos y se publica con un botón.

---

## 🔌 CÓMO ACTIVARLO (configuración inicial, una sola vez)

El panel usa **Netlify Identity** para el login. Requiere que tu sitio esté en Netlify
conectado a un repositorio de GitHub. Sigue estos pasos:

### Paso 1 — Sube el sitio a GitHub + Netlify
El panel **necesita** que Netlify tenga acceso al código (para guardar los cambios).
La forma recomendada:

1. Crea una cuenta gratis en **GitHub** (https://github.com).
2. Sube la carpeta de tu proyecto a un repositorio nuevo.
   *(Si no sabes cómo, puedo darte el tutorial paso a paso.)*
3. En **Netlify** → "Add new site" → "Import an existing project" → elige tu repositorio de GitHub.
4. En la configuración de build, usa:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Dale "Deploy". ✅

> ⚠️ Importante: para que el panel guarde cambios, el sitio debe venir de GitHub,
> NO de arrastrar la carpeta manualmente.

### Paso 2 — Activa Netlify Identity
1. En Netlify, entra a tu sitio → pestaña **"Identity"**.
2. Haz clic en **"Enable Identity"**.

### Paso 3 — Activa Git Gateway
1. En Netlify → **Site settings → Identity → Services**.
2. Busca **"Git Gateway"** y haz clic en **"Enable Git Gateway"**.

### Paso 4 — Invítate a ti mismo/a
1. En Netlify → pestaña **Identity** → **"Invite users"**.
2. Escribe tu correo electrónico y envía la invitación.
3. Revisa tu correo, acepta la invitación y crea tu contraseña.

### Paso 5 — ¡Entra al panel!
1. Ve a **`https://tu-sitio.com/admin/`**
2. Inicia sesión con tu correo y contraseña.
3. 🎉 Ya puedes editar tu sitio con clics.

---

## ✍️ CÓMO EDITAR (uso diario)

1. Entra a `https://tu-sitio.com/admin/` e inicia sesión.
2. En el menú de la izquierda elige qué quieres editar
   (Inicio, Nosotros, Servicios o Datos Generales).
3. Cambia los textos en los formularios.
4. Para imágenes: haz clic en el campo de imagen → "Upload" → elige tu foto.
5. Cuando termines, haz clic en **"Publish"** (Publicar) arriba a la derecha.
6. En 1–2 minutos, tu sitio se actualiza solo. ✨

> 💡 Los cambios se guardan en tu repositorio de GitHub y Netlify reconstruye
> el sitio automáticamente. No tienes que hacer nada más.

---

## 🖼️ Consejos para las imágenes

- Usa imágenes en formato **JPG** y de buen tamaño (horizontales para el inicio).
- Trata de que pesen menos de 500 KB para que el sitio cargue rápido.
- Las imágenes que subas se guardan en la carpeta `images` automáticamente.

---

## ❓ Preguntas frecuentes

**¿Puedo tener varios administradores?**
Sí. En Netlify → Identity → "Invite users", invita a más personas con su correo.

**¿Y si me equivoco al editar?**
Todos los cambios quedan guardados en GitHub con historial. Se puede revertir.
Además, si dejas un campo vacío, el sitio usa un texto por defecto para no romperse.

**¿Puedo editar desde el celular?**
Sí, el panel `/admin/` funciona desde el navegador del teléfono.

**¿Esto tiene costo?**
No. Netlify Identity y Decap CMS son gratuitos para uso normal.

---

## 🆘 Si el panel no carga o no puedes entrar

- Verifica que hiciste los pasos 2, 3 y 4 (Identity + Git Gateway + invitación).
- Asegúrate de entrar con la barra final: `/admin/` (con la diagonal al final).
- Revisa que el sitio se haya subido desde GitHub (no arrastrando la carpeta).

---

**¡Listo!** Ahora tienes un sitio moderno y rápido, PERO editable con clics como WordPress. 🙌
Si te atoras en la configuración inicial, dime en qué paso vas y te ayudo.
