---
title: Por qué Meta y Shopify no muestran las mismas ventas
description: Qué cuenta cada plataforma, qué diferencias son normales y cómo encontrar un error de píxel o de API de Conversiones.
date: 2026-12-23
updated: 2026-12-24
translation: why-meta-and-shopify-sales-do-not-match
service: meta
---

Meta y Shopify casi nunca muestran el mismo número, y no siempre es un error. Cada uno responde a una pregunta distinta. Shopify te dice cuántos pedidos has recibido. Meta te dice en cuántos cree que han influido sus anuncios.

Lo importante es saber qué diferencia es normal y cuál indica que algo está mal configurado.

## Qué cuenta cada uno

**Shopify** registra cada pedido y, en sus informes de marketing, suele asignarlo a la visita que trajo al cliente. Si alguien vio tu anuncio, se fue y volvió dos días después buscando tu marca en Google, el pedido puede aparecer como búsqueda.

**Meta** cuenta una compra si esa persona vio o tocó un anuncio dentro de un plazo. Con la configuración habitual son siete días desde el clic, un día desde otras interacciones con el anuncio y un día desde la visualización. En el ejemplo anterior, Meta también se apunta la venta.

Los dos informes son correctos según sus reglas.

<figure class="fig"><svg viewBox="0 0 400 282" role="img" aria-labelledby="fechas-t fechas-d"><title id="fechas-t">Un mismo pedido, dos informes distintos</title><desc id="fechas-d">Una persona toca el anuncio el lunes, busca la marca en Google el miércoles y compra. Meta apunta la venta al lunes y Shopify al miércoles.</desc><path d="M20 34H380" stroke="#0C2430" stroke-width="4"/><circle cx="90" cy="34" r="11" fill="#E2543E"/><text x="90" y="14" font-size="16" font-weight="800" fill="#0C2430" text-anchor="middle">Lunes</text><text x="90" y="68" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">Toca el anuncio</text><text x="90" y="88" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">y se va</text><circle cx="310" cy="34" r="11" fill="#E2543E"/><text x="310" y="14" font-size="16" font-weight="800" fill="#0C2430" text-anchor="middle">Miércoles</text><text x="310" y="68" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">Busca tu marca</text><text x="310" y="88" font-size="15" font-weight="500" fill="#0C2430" text-anchor="middle">en Google y compra</text><rect x="0" y="112" width="400" height="78" fill="#0B5D7E"/><path d="M79 113l11-12 11 12Z" fill="#0B5D7E"/><text x="16" y="137" font-size="18" font-weight="800" fill="#fff" text-anchor="start">Meta: 1 compra, el lunes</text><text x="16" y="159" font-size="15" font-weight="500" fill="#fff" text-anchor="start">La asigna al anuncio porque el clic</text><text x="16" y="179" font-size="15" font-weight="500" fill="#fff" text-anchor="start">fue hace menos de siete días</text><rect x="0" y="204" width="400" height="78" fill="#2FB35B"/><path d="M299 205l11-12 11 12Z" fill="#2FB35B"/><text x="16" y="229" font-size="18" font-weight="800" fill="#06281A" text-anchor="start">Shopify: 1 pedido, el miércoles</text><text x="16" y="251" font-size="15" font-weight="500" fill="#06281A" text-anchor="start">Puede aparecer como búsqueda,</text><text x="16" y="271" font-size="15" font-weight="500" fill="#06281A" text-anchor="start">porque de ahí vino la última visita</text></svg><figcaption>Un solo pedido, contado bien por los dos, en días y canales distintos. Ejemplo con la ventana de siete días desde el clic.</figcaption></figure>

## Qué cambió en 2026

Si comparas con el año pasado, ten en cuenta que Meta ha cambiado su forma de contar:

- Desde marzo de 2026, la atribución por clic solo tiene en cuenta los clics en el enlace. Antes también contaban otros toques en el anuncio.
- La antigua categoría de visualización con interacción pasó a llamarse atribución por interacción e incluye esas otras acciones.
- En enero [dejaron de estar disponibles en la API](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/) las ventanas de siete y veintiocho días por visualización, así que algunos informes externos muestran menos ventas que antes.

Tienes el detalle en este [análisis de la atribución de Meta Ads](https://www.jonloomer.com/meta-ads-attribution-2026/), en inglés.

## Diferencias normales

- **La fecha.** Meta suele asignar la venta al día en que se vio o tocó el anuncio. Shopify, al día del pedido.
- **La zona horaria.** Si la cuenta publicitaria y la tienda no usan la misma, los días no coinciden.
- **Las cancelaciones y devoluciones.** Shopify las resta en las ventas netas. Meta normalmente conserva la compra original.
- **El consentimiento.** Si un visitante no acepta las cookies, Meta puede no recibir esa compra.
- **Los impuestos y el envío.** Puedes estar enviando a Meta el total del pedido y mirando en Shopify las ventas netas.

## Señales de que hay un error

Sospecha de la configuración cuando veas algo de esto:

1. Meta muestra más compras que pedidos totales tiene tu tienda.
2. El número de compras en Meta es casi exactamente el doble.
3. Shopify tiene pedidos todos los días y Meta lleva varios sin registrar ninguno.
4. El valor de las compras aparece a cero o en otra moneda.

## Cómo comprobarlo

### Haz un pedido de prueba

Compra desde un móvil, acepta las cookies y busca el pedido en el administrador de eventos. Debe llegar un evento de compra con el valor y la moneda correctos.

### Revisa la deduplicación

Muchas tiendas envían la compra dos veces a propósito: una desde el navegador, con el píxel, y otra desde el servidor, con la API de Conversiones. Meta las une si las dos llevan el mismo nombre de evento y el mismo identificador. Si no coinciden, cuenta dos ventas.

### Busca píxeles repetidos

Es habitual tener el píxel instalado en la aplicación oficial, en el código del tema y en una app antigua. Deja una sola instalación.

### Compara el mismo periodo

Usa las mismas fechas, la misma zona horaria y la misma moneda. En Meta puedes comparar además la configuración de atribución y ver qué parte viene de clics y qué parte de visualizaciones.

## Qué número usar para decidir

Para saber cómo va el negocio, usa Shopify: son los pedidos reales. Para comparar un anuncio con otro, usa Meta, porque aplica la misma regla a todos.

Y una vez por semana mira el conjunto: ventas totales de la tienda frente a inversión total en anuncios. Si inviertes más y las ventas totales no se mueven, da igual lo bien que se vea el panel de Meta.
