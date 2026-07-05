# 📩 Guía del Formulario de Contacto / Cotización (Netlify Forms)

Tu sitio usa **Netlify Forms**, el sistema de formularios integrado de Netlify.
Es **100% gratis** (hasta 100 envíos al mes) y NO requiere Formspree ni servicios de pago.

Cuando alguien envía el formulario emergente:
1. ✅ La consulta se guarda en Netlify y te llega por **correo**.
2. ✅ El cliente ve una pantalla de confirmación profesional en el sitio.

---

## 🔧 ACTIVARLO (una sola vez, muy fácil)

> ⚠️ Requisito: el sitio debe estar subido a Netlify **desde GitHub** (no arrastrando
> la carpeta), para que Netlify detecte el formulario al construir.

### Paso 1 — Verifica que el formulario fue detectado
1. Sube/actualiza tu sitio en Netlify (con `npm run build` y deploy).
2. En Netlify entra a tu sitio → pestaña **"Forms"** (Formularios).
3. Deberías ver un formulario llamado **`cotizacion-praxis`**. ✅
   - Si no aparece: ve a **Site settings → Forms → Enable form detection**,
     y vuelve a hacer deploy.

### Paso 2 — Configura a qué correo llegan las consultas
1. En Netlify → tu sitio → **Forms** → **Settings & notifications**
   (o **Site settings → Forms → Form notifications**).
2. Haz clic en **"Add notification"** → **"Email notification"**.
3. En el correo escribe: **adm2022scr@gmail.com**
4. Elige el formulario `cotizacion-praxis`.
5. Guarda. ✅

¡Listo! Ahora cada solicitud llega a ese correo automáticamente.

---

## 📥 Dónde ver las consultas recibidas

Todas las solicitudes quedan guardadas en:
**Netlify → tu sitio → Forms → cotizacion-praxis**

Ahí puedes ver nombre, correo, teléfono, servicio y mensaje de cada persona,
aunque no revises el correo.

---

## ✉️ ¿Y la respuesta automática al cliente?

Netlify Forms (plan gratis) **no envía autorespuesta automática** al cliente,
pero el cliente **sí ve una confirmación profesional en pantalla** al enviar
("¡Solicitud enviada con éxito!").

Para responderle por correo tienes 2 opciones:
- **Manual (recomendado y gratis):** cuando te llegue la notificación a
  adm2022scr@gmail.com, simplemente respóndele al cliente (su correo viene incluido).
- **Automático:** se puede configurar con una automatización externa (Zapier/Make)
  o con Netlify Functions. Si lo necesitas, dime y te ayudo a montarlo.

---

## 🛡️ Protección anti-spam

El formulario ya incluye un campo "trampa" (honeypot) oculto que filtra
automáticamente los envíos de robots. No tienes que hacer nada.

---

## 🧪 Cómo probarlo

1. Entra a tu sitio publicado.
2. Haz clic en cualquier botón "Contáctanos" o "Solicitar cotización".
3. Llena el formulario con datos de prueba y envíalo.
4. Verifica:
   - Que aparezca la pantalla "¡Solicitud enviada con éxito!"
   - Que la consulta aparezca en **Netlify → Forms**
   - Que llegue el correo a **adm2022scr@gmail.com**

> 💡 El formulario solo funciona en el sitio **publicado en Netlify**, no en pruebas locales.

---

## ❓ ¿Dónde aparece el formulario?

El formulario emergente se abre desde TODOS estos botones:
- "Contáctanos" del menú superior (escritorio y móvil)
- "Agenda una consulta" (secciones CTA)
- "Solicitar cotización" en cada servicio (página Servicios)
- "Contáctanos" al final de cada artículo del blog

---

**¡Listo!** Sistema de contacto profesional, gratis e integrado con tu Netlify. 🙌
