# PizzaYa

Sitio de menú y pedidos de PizzaYa, en Resistencia, Chaco.

## Ejecutar localmente

Requiere Node.js 18 o posterior.

    npm start

Abrí http://127.0.0.1:3000. Para cambiar el puerto, definí `PORT`.

## Contenido

- `data.js` reúne productos, categorías y sucursales.
- `app.js` incluye la navegación, las fichas, el pedido guardado en el navegador y los enlaces a WhatsApp.
- `styles.css` contiene los estilos adaptables.
- `assets/pizzaya/` contiene el logo de perfil, las fotos seleccionadas de [@pizzaya.pizzaya](https://www.instagram.com/pizzaya.pizzaya/) y los recortes usados en el menú.
- `favicon.svg` e `icon.png` son los íconos del navegador. `social.jpg` es la imagen para compartir en WhatsApp y otras redes.

El servidor genera la URL absoluta de la imagen social a partir del dominio de la solicitud. En producción podés definir `SITE_URL` con la URL pública del sitio, por ejemplo `https://ejemplo.com`.

Los pedidos se coordinan por WhatsApp con la sucursal elegida. Los precios y los sabores disponibles se consultan al comercio. La pizza a la piedra se indica para la sucursal de Corrientes, según la publicación de Instagram.

Antes de publicar, confirmá con el comercio la disponibilidad del menú, los teléfonos y los derechos de uso de las imágenes.
