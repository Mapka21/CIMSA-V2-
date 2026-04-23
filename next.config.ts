import type { NextConfig } from "next";

const securityHeaders = [
  // Evita que tu sitio sea embebido en iframes de otros dominios (anti-clickjacking y anti-estafa)
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  // Evita que el navegador adivine el tipo de archivo (anti-MIME sniffing)
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // Fuerza HTTPS siempre (anti-downgrade attacks)
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  // Controla qué info de referrer se comparte
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // Desactiva features del navegador que no usas
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  // Content Security Policy — controla qué recursos puede cargar la página
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      // Scripts: solo tu dominio + Vercel Analytics + next-themes (inline scripts necesarios)
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live https://*.vercel-insights.com",
      // Estilos: solo tu dominio + inline (Tailwind lo necesita)
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      // Fuentes: Google Fonts
      "font-src 'self' https://fonts.gstatic.com",
      // Imágenes: tu dominio + data URIs
      "img-src 'self' data: blob: https:",
      // Conexiones: tu API + Vercel Analytics + Google Maps
      "connect-src 'self' https://*.vercel-insights.com https://vitals.vercel-insights.com",
      // Frames: solo Google Maps para el mapa de contacto
      "frame-src https://maps.google.com https://www.google.com",
      // Base URI
      "base-uri 'self'",
      // Formularios: solo tu propio dominio
      "form-action 'self'",
    ].join('; '),
  },
  // Anti-XSS en navegadores legacy
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
]

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
  async headers() {
    return [
      {
        // Aplica a todas las rutas
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  // Evita exponer info del servidor en los headers
  poweredByHeader: false,
};

export default nextConfig;
