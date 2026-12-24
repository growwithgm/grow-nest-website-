---
title: Tengo clics en Meta Ads, pero no ventas
description: Siete comprobaciones, en orden, para saber si falla el anuncio, la página, el pago o la medición antes de tocar el presupuesto.
date: 2026-12-23
updated: 2026-12-24
translation: clicks-but-no-sales
service: audit
---

Si la gente hace clic y nadie compra, el problema puede estar en cuatro sitios: a quién le llega el anuncio, lo que promete, lo que encuentra en tu tienda o cómo mides la venta. Cambiar la campaña sin saber cuál de los cuatro falla suele empeorar las cosas.

Haz estas comprobaciones en orden. Las primeras son rápidas y descartan los errores más graves.

## 1. Compra en tu propia tienda desde el móvil

Abre tu anuncio en el teléfono, no en el ordenador, y termina un pedido real. Fíjate en lo que tarda la página, en si el precio es el mismo que en el anuncio y en si aparecen todos los métodos de pago.

Revisa sobre todo:

- El coste de envío. Si solo aparece en el último paso, muchos se van ahí.
- Los métodos de pago. En España, comprueba que funcionan tarjeta y Bizum si los ofreces.
- Los códigos de descuento que anuncias.
- El botón de comprar en variantes agotadas.

Si el pedido no se puede terminar, para la campaña y arregla eso primero.

## 2. Comprueba que la venta se mide

Entra en tu administrador de eventos de Meta y busca el pedido que acabas de hacer. Debe aparecer un evento de compra con su valor y su moneda, una sola vez.

Si no aparece, quizá sí estás vendiendo y Meta no se entera. Si aparece dos veces, el píxel y la API de Conversiones están enviando la misma compra sin un identificador común. Lo explicamos en la guía sobre [por qué Meta y Shopify no muestran las mismas ventas](/guias/por-que-meta-y-shopify-no-muestran-las-mismas-ventas/).

## 3. Mira qué objetivo tiene la campaña

Una campaña de tráfico busca a gente que hace clic. Una campaña de ventas busca a gente que compra. Si elegiste tráfico, Meta está haciendo justo lo que le pediste.

En una campaña de ventas, revisa también el evento elegido en el conjunto de anuncios. Si está optimizando para «ver contenido» o «añadir al carrito», te traerá personas que hacen eso.

## 4. Separa los clics en el enlace del resto

La columna «Clics (todos)» incluye toques en la foto, en el perfil o en «ver más». La que te interesa es **clics en el enlace**, y mejor todavía, **visitas a la página de destino**.

Si hay muchos clics en el enlace y pocas visitas, la página tarda demasiado en cargar o la gente toca sin querer.

## 5. Encuentra el paso en el que se van

Mira en Shopify o en GA4 cuántas personas llegan a cada paso:

| Dónde se corta | Qué suele pasar |
|---|---|
| Visitan el producto y no añaden al carrito | El precio, las fotos, las tallas o la confianza no convencen |
| Añaden al carrito y no empiezan el pago | Los gastos de envío o los plazos aparecen tarde |
| Empiezan el pago y no terminan | Falta su método de pago, hay un error o piden demasiados datos |
| Ni siquiera miran el producto | El anuncio promete algo distinto de lo que ven al llegar |

Con esto ya sabes qué página hay que arreglar.

<figure class="fig"><svg viewBox="0 0 400 400" role="img" aria-labelledby="embudo-t embudo-d"><title id="embudo-t">En qué paso se pierde la venta</title><desc id="embudo-d">Seis pasos desde el clic hasta la compra medida en Meta y qué revisar si el recorrido se corta en cada uno.</desc><rect x="0" y="0" width="400" height="38" fill="#0B5D7E"/><text x="14" y="25" font-size="17" font-weight="800" fill="#fff" text-anchor="start">1. Clic en el enlace</text><path d="M14 38v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="58" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Se corta aquí: la página carga lenta</text><rect x="0" y="72" width="372" height="38" fill="#0B5D7E"/><text x="14" y="97" font-size="17" font-weight="800" fill="#fff" text-anchor="start">2. Ve el producto</text><path d="M14 110v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="130" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Se corta aquí: precio, fotos o confianza</text><rect x="0" y="144" width="344" height="38" fill="#0B5D7E"/><text x="14" y="169" font-size="17" font-weight="800" fill="#fff" text-anchor="start">3. Añade al carrito</text><path d="M14 182v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="202" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Se corta aquí: envío o plazos por sorpresa</text><rect x="0" y="216" width="316" height="38" fill="#0B5D7E"/><text x="14" y="241" font-size="17" font-weight="800" fill="#fff" text-anchor="start">4. Empieza el pago</text><path d="M14 254v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="274" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Se corta aquí: falta su método de pago</text><rect x="0" y="288" width="288" height="38" fill="#0B5D7E"/><text x="14" y="313" font-size="17" font-weight="800" fill="#fff" text-anchor="start">5. Pedido hecho</text><path d="M14 326v30" stroke="#E2543E" stroke-width="3" stroke-dasharray="5 4"/><text x="26" y="346" font-size="15" font-weight="500" fill="#0C2430" text-anchor="start">Se corta aquí: la medición falla</text><rect x="0" y="360" width="260" height="38" fill="#2FB35B"/><text x="14" y="385" font-size="17" font-weight="800" fill="#06281A" text-anchor="start">6. Compra en Meta</text></svg><figcaption>El recorrido de una venta. Busca el primer paso en el que caen los números y empieza por ahí.</figcaption></figure>

## 6. Compara el anuncio con la página

Pon el anuncio y la página de producto uno al lado del otro. Debe ser el mismo producto, el mismo precio y la misma oferta, y tiene que verse sin bajar.

Un error frecuente es anunciar un vestido y enviar a la gente a la portada. Quien ha hecho clic quería ese vestido y no va a buscarlo.

## 7. Dale datos suficientes antes de decidir

Con pocas visitas, no tener ventas puede ser casualidad. Antes de apagar un anuncio, mira cuántas visitas necesita tu tienda para conseguir una venta con el resto de canales y compara.

Evita también cambiar el presupuesto, el público y el anuncio el mismo día. Si mejora, no sabrás por qué.

## Por dónde empezar

Empieza por el pago, sigue con la medición y deja la campaña para el final. Una página que no convence seguirá sin convencer con más presupuesto.
