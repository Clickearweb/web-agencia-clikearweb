# ClikearWeb · Estudio Digital

Sitio web del estudio **ClikearWeb** — *Tu negocio, a un clic de crecer.*

Hecho con Next.js 16 (App Router), TypeScript, Tailwind CSS 4 y lucide-react (íconos).
No tiene servidor propio, base de datos, claves ni servicios pagos: todas las consultas
se envían por WhatsApp.

---

## Dónde se cambia cada cosa

| Qué querés cambiar | Archivo |
| --- | --- |
| WhatsApp, Instagram, email, dirección final del sitio, textos de marca y SEO | `data/site.ts` |
| Precios y contenido de los planes, nota de precios, otros servicios | `data/plans.ts` |
| Proyectos del portfolio | `data/projects.ts` |
| Servicios (las 6 tarjetas) | `data/services.ts` |
| Por qué elegirnos, proceso, texto de Nosotros, preguntas frecuentes, opciones del formulario | `data/content.ts` |
| Logos e imagen para redes | `public/brand/` (y `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`, `app/opengraph-image.png`) |
| Capturas del portfolio | `public/projects/<proyecto>/desktop.jpg` y `mobile.jpg` |

### WhatsApp
En `data/site.ts`, completá `whatsappNumber` con el número **solo con dígitos y código de país**
(formato argentino: `549` + código de área sin 0 + número sin 15).

Mientras esté vacío:
- los botones "Consultar" y "Solicitar presupuesto" llevan al formulario de contacto;
- el botón flotante de WhatsApp no aparece;
- el formulario avisa que el número todavía no está configurado y no envía nada.

### Agregar un proyecto al portfolio
1. Creá la carpeta `public/projects/<nombre-del-proyecto>/` con `desktop.jpg` (1440 × 900) y `mobile.jpg` (780 × 1688).
2. Copiá uno de los bloques de `data/projects.ts` y cambiá los datos.
3. Las funciones que todavía no estén publicadas se marcan con `inDevelopment: true`
   (se muestran como "en desarrollo").

---

## Probarlo en tu computadora

Necesitás Node.js 20 o más nuevo.

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

Otros comandos:

```bash
npm run build   # arma la versión final (también revisa tipos)
npm run lint    # revisa el código
npx serve out   # muestra la versión final ya armada (carpeta out/)
```

---

## Publicarlo en Netlify

La web es 100% estática: `npm run build` genera la carpeta `out/` y eso es lo que se publica.
La configuración ya está en `netlify.toml` (comando `npm run build`, carpeta `out`).

1. En Netlify: **Add new project → Import an existing project → GitHub**, elegí
   `Clickearweb/web-agencia-clikearweb`. Toma la configuración sola.
2. Cada vez que se guarda un cambio en GitHub, Netlify vuelve a publicar.
   Ojo: cada publicación gasta 15 de los 300 créditos mensuales del plan gratis,
   así que conviene juntar cambios y publicar de a varios.
3. Cuando tengas el dominio propio, cargalo en `siteUrl` de `data/site.ts`
   (o como variable `NEXT_PUBLIC_SITE_URL` en Netlify). Sin eso se usa la dirección de Netlify.
4. El año del pie de página se fija al publicar: en enero hay que volver a publicar.

Plan gratis de Netlify: 300 créditos por mes, nunca cobra. Si se terminan, la web
se pausa hasta el mes siguiente. Cada GB de visitas gasta 20 créditos.

La versión anterior sigue en Vercel: https://web-agencia-clikearweb.vercel.app (equipo bot-ig).

---

## Qué incluye

- Encabezado fijo con menú para celular, hero con capturas reales, servicios, portfolio
  con visor de capturas, planes, otros servicios, por qué elegirnos, proceso, nosotros,
  preguntas frecuentes, formulario de presupuesto y pie de página.
- Páginas `/privacidad` y `/terminos`.
- SEO: título y descripción, Open Graph, favicon, `sitemap.xml`, `robots.txt` y datos
  estructurados (ProfessionalService y FAQPage).
- Animaciones suaves al hacer scroll hechas solo con CSS; se desactivan si el usuario
  pidió menos movimiento en su sistema. No se usó Framer Motion porque no hacía falta.
- El formulario no guarda datos: arma un mensaje de WhatsApp que la persona decide enviar.

Ver `PENDIENTES.md` para lo que falta completar.
