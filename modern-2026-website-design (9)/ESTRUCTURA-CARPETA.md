# 📁 Estructura de la carpeta — Qué subir a GitHub

Tu carpeta YA está lista. Esta es la estructura EXACTA que debe tener.
Si al abrir tu carpeta ves esto (sin ZIP y sin `node_modules`), ¡está perfecta! ✅

```
📂 praxis-consultoria/   ← (tu carpeta principal)
│
├── 📄 index.html                  ✅ SUBIR
├── 📄 package.json                ✅ SUBIR
├── 📄 package-lock.json           ✅ SUBIR (si existe)
├── 📄 vite.config.ts              ✅ SUBIR
├── 📄 tsconfig.json               ✅ SUBIR
├── 📄 netlify.toml                ✅ SUBIR  (arregla el error 404)
├── 📄 .gitignore                  ✅ SUBIR  (ignora lo innecesario)
│
├── 📂 src/                        ✅ SUBIR  (todo el código)
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── 📂 components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Stats.tsx
│   │   ├── Clients.tsx
│   │   ├── TestimonialsNews.tsx
│   │   ├── CTA.tsx
│   │   ├── Footer.tsx
│   │   ├── Logo.tsx
│   │   ├── PageHero.tsx
│   │   ├── ScrollToTop.tsx
│   │   ├── ArticleBody.tsx
│   │   └── 📂 contact/
│   │       ├── QuoteModal.tsx
│   │       └── QuoteModalContext.tsx
│   ├── 📂 pages/
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ServicesPage.tsx
│   │   ├── BlogPage.tsx
│   │   └── BlogPostPage.tsx
│   ├── 📂 content/
│   │   ├── ContentContext.tsx
│   │   └── defaults.ts
│   ├── 📂 hooks/
│   │   └── useReveal.ts
│   └── 📂 utils/
│       └── cn.ts
│
├── 📂 public/                     ✅ SUBIR  (imágenes y contenido editable)
│   ├── _redirects                 (arregla el error 404)
│   ├── 📂 images/
│   │   ├── logo-praxis.png
│   │   ├── hero-city.jpg
│   │   ├── article-1.jpg
│   │   └── article-2.jpg
│   ├── 📂 content/
│   │   ├── home.json
│   │   ├── about.json
│   │   ├── services.json
│   │   └── general.json
│   └── 📂 admin/                  (panel de administración)
│       ├── index.html
│       └── config.yml
│
└── 📂 (guías de ayuda .md)        ✅ SUBIR (opcional, son tus manuales)
    ├── GUIA-DE-EDICION.md
    ├── GUIA-PANEL-ADMIN.md
    ├── GUIA-FORMULARIO.md
    ├── TUTORIAL-SUBIR-A-INTERNET.md
    ├── TUTORIAL-GITHUB-PASO-A-PASO.md
    └── ESTRUCTURA-CARPETA.md
```

---

## ❌ Lo que NO debe estar (o se ignora automáticamente)

```
❌ node_modules/     → Carpeta pesadísima. Netlify la crea sola.
❌ dist/             → Netlify la genera sola al construir.
❌ cualquier .zip    → ¡NUNCA subir el ZIP!
```

> 💡 El archivo `.gitignore` ya ignora `node_modules` y `dist` automáticamente.
> No tienes que borrarlas manualmente; GitHub Desktop simplemente no las subirá.

---

## ✅ Cómo saber si tu carpeta está bien

Abre tu carpeta en el explorador de archivos y confirma:

1. ✅ Ves archivos y carpetas SUELTOS (no un archivo .zip)
2. ✅ Ves las carpetas `src` y `public`
3. ✅ Ves `index.html`, `package.json`, `netlify.toml`

Si `node_modules` aparece, **no pasa nada** — GitHub Desktop la ignora sola gracias
al `.gitignore`.

---

## 🚀 Siguiente paso

Con esta carpeta lista, sigue el archivo **TUTORIAL-GITHUB-PASO-A-PASO.md**:
1. GitHub Desktop → Add Local Repository → elige ESTA carpeta
2. Commit to main → Publish repository
3. Conecta con Netlify (build: `npm run build`, publish: `dist`)
```
```
```
```

**¡Tu carpeta ya está lista para subir!** 🎉
