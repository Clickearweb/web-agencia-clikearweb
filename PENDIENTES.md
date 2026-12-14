# Pendientes para publicar

## Datos que faltan (no se inventaron)
- [x] **Número de WhatsApp** → cargado en `data/site.ts` → `whatsappNumber` (provisorio: número personal 11 5663-8823).
      Cuando haya un número propio de ClikearWeb, cambiarlo solo ahí.
- [ ] **Usuario de Instagram** → `data/site.ts` → `instagram` (sin @). Vacío = no se muestra.
- [x] **Email de contacto** → cargado: clickearweb@gmail.com (`data/site.ts` → `email`).
- [ ] **Dominio final del sitio** → `data/site.ts` → `siteUrl` (ej. `https://www.tudominio.com`).

## Imágenes
- [x] Logo en vector (SVG) → `public/brand/logo-horizontal-dark.svg` (blanco y cian, usado en el sitio), `logo-horizontal.svg` (original, para fondos claros) y `logo-horizontal-white.svg` (todo blanco).
- [ ] Revisar `public/brand/og-image.png` (la imagen que se ve al compartir el link en redes).
- [ ] Volver a sacar las capturas del portfolio cuando cambien los sitios
      (por ejemplo, cuando Heladería Palmeiras tenga sus fotos reales).

## Portfolio
- [ ] Cuando la agenda de turnos, el panel y el ingreso con Google de Codi Barber y MF estén
      publicados, sacar `inDevelopment: true` de esas funciones en `data/projects.ts`
      y borrar la aclaración `statusNote`.
- [ ] Confirmar con cada negocio que está de acuerdo con aparecer en el portfolio.

## Textos a revisar
- [ ] Respuestas de preguntas frecuentes (`data/content.ts`): plazos, mantenimiento y medios de pago.
- [ ] Política de privacidad y Términos (`app/privacidad`, `app/terminos`): son textos generales;
      conviene que alguien los revise antes de publicar.

## Publicación (solo con tu OK)
- [x] Repositorio `Clickearweb/web-agencia-clikearweb` creado y código subido (público desde el 14/12/2026: el plan gratis de Netlify no arma repositorios privados de organizaciones).
- [x] Publicado en Vercel: https://web-agencia-clikearweb.vercel.app
- [ ] Pasar a Netlify (plan gratis, permite uso comercial): el código ya está listo como sitio estático. Falta crear la cuenta e importar el repositorio. Cuando ande, dar de baja la de Vercel.
- [ ] Conectar el dominio propio cuando lo tengas (y cargarlo en `siteUrl`).
