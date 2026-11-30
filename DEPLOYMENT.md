# Despliegue en Vercel

La página no almacena datos ni necesita credenciales. El formulario prepara una solicitud en WhatsApp; la persona debe enviarla y el consultorio debe confirmar la cita.

1. Importa el repositorio del proyecto en Vercel.
2. Conserva la configuración de `vercel.json`: comando `bun run build` y carpeta `dist/client`.
3. Despliega. La página `/` se genera como HTML estático y conserva las interacciones del navegador. Vercel sirve únicamente los archivos de `dist/client`, no el servidor generado por la plantilla.

No se ha ejecutado una publicación en una cuenta de Vercel desde esta sesión.

## Imágenes reemplazables

- Fotografía ilustrativa: `src/assets/physiotherapy.jpg`.
- Logotipo CUCEI: `src/assets/cucei-logo.png`. Se mantiene completo y proporcional con `object-contain`.

Los archivos se incluyen directamente en el sitio, sin depender del alojamiento de imágenes de Lovable. El mapa requiere conexión con Google y las solicitudes abren WhatsApp.