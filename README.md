# NewCore — Brand Book Interactivo y Simulador de Medios Digitales

Portal web interactivo complementario a la presentación ejecutiva de **NewCore** (desarrollo de aplicaciones web y móviles para instituciones de educación superior en Venezuela).

- **Autor:** Josue Carrero
- **Stack:** Vite + React + Tailwind CSS + Lucide Icons
- **Logotipo oficial:** Propuesta B (*Núcleo Prismático*)
- **Regla cromática:** 60 % Base (`#FFFFFF` / `#F8FAFC`, `#3B0A5A`, `#1746A2`) · 30 % Secundario (`#5F9DF7`) · 10 % Acento y CTAs (`#FF731D`, `#FFE178`)

---

## Funcionalidades Interactivas (Enfoque Prosumidor)

1. **Branding Estratégico:** Clasificación de marca (Adá-Lameiras, 2022), 3 ejes de identidad, 5 principios del branding, FODA corporativo filtrable, Brand Persona, matriz estratégica estilo Slack, Buyer Persona (*Dr. Alejandro Méndez*) y análisis de prosumidor (*interactividad vs. interacción*).
2. **Look & Feel Interactivo:**
   - Visor del logotipo (*Propuesta B*) con conmutador en vivo de variantes (Color horizontal, Color vertical, Negativo Violeta `#3B0A5A`, Negativo Azul `#1746A2`, Escala de grises, 1 tinta `#000000`, 1 tinta `#FFFFFF` e Isotipo Avatar), toggle de **área de seguridad (`1x`) y retícula (`10x×10x`)** y galería de usos incorrectos.
   - Paleta interactiva con copiado en 1 clic de **HEX, RGB y CMYK** + visualizador de la regla 60-30-10.
   - Probador tipográfico en vivo (**Montserrat** e **Inter**).
3. **Plan de Medios Digitales + Simulador Dual:**
   - Pilares, iniciativas y tabla filtrable de la grilla de lanzamiento (Estilo Web, Enfoque y Fase del Funnel Inbound).
   - **Simulador de Feed 3×3 de Instagram (`@newcore.ve`)** y **Vista B2B de LinkedIn**.
   - Modal interactivo por publicación con arte HD (`1080×1350 px`), alternador de *copy* Instagram / LinkedIn, botón de copiado instantáneo y métricas KPI.

---

## Instalación Local

```bash
npm install
npm run dev
```

Para generar el paquete de producción:

```bash
npm run build
npm run preview
```

---

## Subir a GitHub y Desplegar en Vercel

### 1. Subir el proyecto a GitHub

Ejecuta estos comandos dentro de la carpeta `web_interactiva`:

```bash
git init
git add .
git commit -m "feat: Brand Book interactivo y simulador de medios NewCore"
git branch -M main
git remote add origin https://github.com/cocosette0105/NewCore.git
git push -u origin main
```

### 2. Desplegar en Vercel (Cero configuración extra)

1. Ingresa a [https://vercel.com/new](https://vercel.com/new) con tu cuenta de GitHub.
2. Selecciona el repositorio `newcore-brandbook`.
3. Vercel detectará automáticamente **Framework Preset: Vite**, **Build Command: `npm run build`** y **Output Directory: `dist`**.
4. Haz clic en **Deploy**. El archivo `vercel.json` incluido ya garantiza el enrutamiento SPA sin errores 404.
5. Copia la URL generada por Vercel (ej. `https://newcore-brandbook.vercel.app`) y pégala + genera el QR en la portada y cierre de tu presentación en Canva.
