# CIMSA Construcciones Industriales — Sitio Web V2

> Sitio web oficial de CIMSA Construcciones Industriales. Más de 20 años edificando estructuras industriales, comerciales y corporativas en Monterrey y toda la República Mexicana.

---

## Vista Previa

![CIMSA Website](public/og-image.png)

**Live:** [cimsaconstrucciones.mx](https://cimsaconstrucciones.mx) &nbsp;|&nbsp; **Deploy:** [cimsa-v2.vercel.app](https://cimsa-v2.vercel.app)

---

## Stack

| Tecnología | Uso |
|---|---|
| **Next.js 16** | Framework principal (App Router) |
| **React 19** | UI |
| **TypeScript** | Tipado estático |
| **Tailwind CSS v4** | Estilos |
| **Framer Motion** | Animaciones |
| **next-themes** | Dark / Light mode |
| **Vercel** | Hosting y deploy |

---

## Páginas

- **/** — Home con hero, estadísticas, proyectos destacados y clientes
- **/clientes-proyectos** — Portafolio completo de 45 proyectos con filtros y modal de detalle
- **/acerca-de** — Historia, crecimiento, servicios, valores y top clientes
- **/contacto** — Formulario de contacto, datos y mapa de ubicación

---

## Características

- 🌙 **Dark / Light mode** — Toggle en el navbar, default oscuro
- ⚡ **Animaciones** — Scroll reveal, parallax, transiciones con Framer Motion
- 📱 **Responsive** — Mobile first, optimizado para todos los dispositivos
- 🔒 **Seguridad** — Headers CSP, HSTS, X-Frame-Options, Permissions Policy
- 🖼️ **Imágenes optimizadas** — Next/Image con WebP y AVIF automático
- 🎨 **Carrusel de clientes** — Animación continua con pausa en hover

---

## Estructura del Proyecto

```
CIMSA-WEBSITE-V2/
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── page.tsx                    # Home
│   ├── clientes-proyectos/
│   ├── acerca-de/
│   └── contacto/
├── components/
│   ├── navigation.tsx
│   ├── footer.tsx
│   ├── home/
│   │   ├── hero-section.tsx
│   │   ├── stats-bar.tsx
│   │   ├── projects-section.tsx
│   │   └── clients-section.tsx
│   ├── projects/
│   │   ├── proyectos-gallery.tsx
│   │   └── project-modal.tsx
│   ├── about/
│   │   └── nosotros-content.tsx
│   └── contact/
│       └── contacto-content.tsx
├── lib/
│   └── projects-data.ts
└── public/
    ├── logos/
    └── project_images/
```

---

## Instalación Local

```bash
# Clonar el repo
git clone https://github.com/Mapka21/CIMSA-V2-.git
cd CIMSA-V2-

# Instalar dependencias
npm install

# Correr en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

---

## Deploy

El proyecto se deploya automáticamente en **Vercel** con cada push a `main`.

```bash
git add .
git commit -m "descripción del cambio"
git push
```

---

## Contacto CIMSA

**Tel:** (81) 83 86 37 70 / 71 / 72  
**Email:** info@cimsaconstrucciones.mx  
**Dirección:** Luis Garza #122, Burócratas Municipales, Apodaca, N.L.  
**Redes:** [LinkedIn](https://www.linkedin.com/company/cimsa-construcciones-industriales-y-mantenimiento-s-de-r-l-de-c-v/about/) · [Instagram](https://www.instagram.com/cimsaconstrucciones/) · [Facebook](https://www.facebook.com/CimsaConstruccionesmx/)

---

<p align="center">
  Desarrollado para <strong>CIMSA Construcciones Industriales</strong> · Monterrey, N.L., México
</p>
