# CRM-Jorge — Versión 10.9 · Pedidos viejos pasados al catálogo actual

**Cambiaron `app.js` y `sw.js`.** En el login tiene que decir **10.9 - 17/12/2026**. Incluye todo lo de la 10.8.
**Entrá una vez como JL**: aparece un aviso con cuántos pedidos se actualizaron.

- Los pedidos guardados con un catálogo anterior se pasan al catálogo actual: cada artículo queda
  apuntando al producto y la abreviación de hoy, así se pueden abrir, editar y enviar sin perder nada.
- No cambian cantidades, precios, totales, deudas ni estadísticas. Cada artículo guarda cómo estaba antes.
- Los artículos que ya no existen en el catálogo (ej. Copa Almendras) quedan como estaban, siguen
  saliendo en el WhatsApp y se listan en Config › Historial.

---

# CRM-Jorge — Versión 10.8 · El WhatsApp del pedido lleva todos los artículos

**Cambiaron `app.js` y `sw.js`.** En el login tiene que decir **10.8 - 17/12/2026**. Incluye todo lo de la 10.7.

- Arreglado: al enviar por WhatsApp un pedido ya guardado (Ventas › Pedidos › abrir el pedido),
  se perdían los renglones de productos cargados con un catálogo anterior (ej. bomboncitos surtido,
  copas, cajas surtidas). Ahora el texto sale de lo que el pedido tiene guardado: todos los renglones,
  con la abreviación del catálogo actual cuando el producto existe, y si no con la que se guardó.
- Si un mismo artículo aparece dos veces en el pedido, sale sumado en un solo renglón.

---

# CRM-Jorge — Versión 10.7 · Edición masiva de saldos

**Cambiaron `app.js` y `sw.js`.** En el login tiene que decir **10.7 - 16/12/2026**. Incluye todo lo de la 10.6.

- En **Deudores**, el admin tiene el botón **"Editar saldos en masa (A-Z)"**: todos los clientes por
  orden alfabético (con letra separadora), buscador y "ver solo los que tienen saldo".
- Escribís el saldo real solo en los que cambian; cada fila muestra cuánto suma o resta.
- Se guarda todo junto con un motivo y una fecha. Si sube: último pedido impago. Si baja: pago
  (o ajuste sin plata, a elección). Las estadísticas de venta no cambian. Cada cambio queda en la
  cuenta y en el historial.

---

# CRM-Jorge — Versión 10.6 · Arreglo del pedido + latas + sin gluten surtido

**Cambiaron `app.js` y `sw.js`.** En el login tiene que decir **10.6 - 16/12/2026**.
**Entrá una vez como JL** para que se agreguen los sabores de las latas y el surtido de sin gluten.

- Arreglado: en el pedido desaparecían productos (Palito Crema Super Crema y Frutilla, las tortas,
  los escoceses, alfajores, tricolor, suizo, etc.). Ahora aparece todo el catálogo: cada producto
  con su caja y, como opción aparte, el surtido.
- Potes: "Pote Sin Gluten Surtido" nuevo (caja x6) y "Pote Gelato Surtido" (caja x8).
- Latas: sabores de la lista del 16/12 (Común 13, Especial 12, Super Especiales 11, Licencias 4).

---

# CRM-Jorge — Versión 10.5 · Catálogo de tu planilla

**Cambiaron `app.js` y `sw.js`.** En el login tiene que decir **10.5 - 16/12/2026**.
**Entrá una vez como JL**: el catálogo se reemplaza por el de tu planilla y aparece un aviso.

- Productos, sabores, abreviaciones, precios y cajas exactamente como en la planilla del 16/12.
- Cada recuadro de la planilla es una familia: en el pedido sus productos van juntos en un mismo recuadro.
- La regla de venta de cada renglón se controla al cargar el pedido (caja cerrada, cajas surtidas,
  frambuesas y arándanos por 4, 6 o caja de 12).
- Los productos que agregaste a mano en Config se conservan.
- Los pedidos viejos se siguen abriendo: se reconocen por la abreviación. Si un renglón ya no existe
  en el catálogo (por ejemplo un balde de 3 Lt de un solo gusto), avisa al editar.
- Pendiente: los sabores de las latas.

---

# CRM-Jorge — Versión 10.4 · Vuelven las abreviaciones de siempre

**Cambió `app.js` (y `sw.js`).** En el login tiene que decir **10.4 - 15/12/2026**.
**Entrá una vez como JL**: el catálogo recupera las abreviaciones y aparece un aviso.

- Todas las abreviaciones del pedido a fábrica vuelven a ser las de antes (paf, pau, pal crema fru,
  pal seibom cookie, almendrado, premium ddl, etc.).
- Los sabores y productos nuevos quedan **sin abreviación**, para que la completes vos en
  Config › Abrir catálogo. Mientras esté vacía, el pedido muestra el nombre del producto y el sabor.
  Quedaron vacíos: Seitu Fan Naranja, Copa Seibom Chocolate y DDL, Bomboncitos Seichoc,
  Carita Chocolate y Vainilla, Friski, Alfajor Seichoc, Pote Gelato Seichoc, las 4 cajas surtidas
  y los baldes de 2, 3 y 5 Lt (sabores nuevos).
- Si alguna la habías cambiado a mano después de la 10.1, se respeta.

---

# CRM-Jorge — Versión 10.3 · Forma de venta dentro de cada producto del catálogo

**Cambiaron `app.js` y `sw.js`.** En el login tiene que decir **10.3 - 15/12/2026**.

- Se quitó la tarjeta suelta "Formas de venta" de Config.
- La forma de venta ahora está en **Config › Abrir catálogo**: en la lista se ve debajo de cada
  producto, y al tocarlo se edita en "Forma de venta": tipo (libre, caja cerrada, caja surtida
  armada, completar la caja, por unidad con cantidades fijas), cantidades permitidas, el texto que
  ve el vendedor y "No se carga suelto".
- Las reglas siguen controlando el pedido igual que en la 10.2.

---

# CRM-Jorge — Versión 10.2 · Formas de venta y fecha de entrega por ciclo

**Cambiaron `app.js` y `sw.js`.** Subí los 4 archivos del .zip (con la sesión de GitHub iniciada).
En el login tiene que decir **10.2 - 15/12/2026**. Incluye todo lo de la 10.1 y la 9.27.
**Entrá una vez como JL**: se aplican los precios, los barrios y las formas de venta.

## Formas de venta (Config › Formas de venta, y en cada producto del pedido)
El pedido **no se puede guardar ni enviar** si no respeta estos formatos:
1. **Caja Torta Helada Surtida** x6: 2 Cookies, 2 Bombón, 2 Isabella.
2. **Caja Bombón Escocés Surtido** x6: 3 negro (clásico), 2 nevado, 1 pistacho.
3. **Caja Alfajor Helado Surtido** x6: 3 Clásico y 3 Blanco.
4. **Caja Almendrado y Tricolor Surtido** x6: 3 y 3.
5. **Pote Gelato 0,750**: sabores a disponibilidad, los sueltos completan la caja de 8.
6. **Bomboncitos**: sabores a disponibilidad, los packs sueltos completan la caja de 8.
7. **Frambuesas y Arándanos**: por unidad, 4 o 6 de cada uno (o caja de 12). Sugerido: caja surtida 6 y 6.
8. **Alfajor Seichoc**: caja x8 cerrada.
Los productos sueltos que ahora van en caja surtida (tortas, escoceses, alfajor x8, almendrado,
tricolor) ya no aparecen para cargar, pero siguen en los pedidos viejos.

## Fecha de entrega de cada ciclo (Config, solo admin)
Lista de las próximas entregas con un botón **Cambiar**. Al mover una entrega (hasta 6 días
antes o después): se mueven el cierre de ese ciclo y la apertura del siguiente, la Ronda, los
pedidos pendientes de esa entrega y los ciclos que muestran los informes. "Volver al día normal" lo deshace.

---

# CRM-Jorge — Versión 10.1 · Lista de precios 04/12/2026 y separadores plegables

**Cambiaron `app.js` y `sw.js`.** Subí los 4 archivos del .zip igual que siempre.
Para verificar: en el login tiene que decir **10.1 - 10/12/2026**.
Esta versión incluye también todo lo de la 9.27 (barrios unificados y buscador en Deudores, más abajo).

## Catálogo y precios del 04/12/2026
**La primera vez que entres como admin (JL)** el catálogo se actualiza solo y aparece un aviso.
- Todos los precios por caja de la lista nueva: impulsivos, postres y bombones, baldes y latas.
- Producto nuevo: **Alfajor Helado Seichoc** (caja x8, impulsivos).
- Sabores exactos del catálogo 2026-2027. Ejemplos: Bomboncitos suma Seichoc; el Pote Gelato suma
  Seichoc; la Copa x220 queda Cookies / Seibom Americana y Frutilla / Seibom Chocolate y DDL;
  los baldes de 3 y 5 Lt pasan a las 6 combinaciones del catálogo; el balde de 2 Lt a sus 2 combinaciones.
- El texto del pedido para WhatsApp sale con nombres completos ("palito seibom cookies",
  "balde 3 lt banana flan granizado") en vez de abreviaturas.
- Balde Gelato 2 Lt: caja x9, se puede pedir suelto por balde.
- Pote Vegano: caja x8 (antes x12).
- Los productos que hayas agregado vos y que no están en la lista se conservan.
- Los pedidos ya guardados se siguen abriendo. Solo un renglón con un sabor que ya no existe
  (por ejemplo un balde de un solo gusto) avisa que no se puede recuperar al editarlo.

## Separadores plegables
Las líneas divisorias son más grandes y se pliegan tocándolas (▼ / ▶):
Ronda (Falta preguntar / No piden / Ya pidieron, con cantidad y total), Deudores por barrio,
Pedidos y Pagos por día, Gira por barrio, semana tipo, inacción, seguimiento y retiros.
Cada teléfono recuerda lo que dejaste plegado.

---

# CRM-Jorge — Versión 9.27 · Barrios unificados y buscador en Deudores

**Cambiaron `app.js` y `sw.js`.** Subí los 4 archivos del .zip igual que siempre.
Para verificar: en el login tiene que decir **9.27 - 04/12/2026**.

## Barrios: un solo nombre por barrio
"Bo.General Paz", "B° Gral. Paz", "general paz" y "General Paz" ahora son el mismo barrio:
**General Paz**. La regla: el nombre de la lista, sin "Bo."/"B°"/"Barrio", con sus tildes
(Argüello, Nueva Córdoba, Villa Cornú) y con mayúsculas prolijas.
- La lista de sugerencias ya no tiene repetidos.
- Lo que se escriba distinto de ahora en adelante se guarda con el nombre unificado.
- **La primera vez que entres como admin (JL)**, el sistema corrige en la base todos los
  contactos viejos y las zonas de la ruta por día. Aparece un aviso con cuántos corrigió.
  Hay que entrar como admin una vez para que quede guardado para todos.
- Informes por barrio, deudores, reparto y ruta agrupan ya unificado.

## Buscador en Deudores
En **Ventas › Deudores** hay una barra para buscar por nombre, negocio, barrio, dirección,
teléfono o vendedor. Muestra cuántos coinciden y cuánto deben entre todos. La ✕ limpia.

---

# CRM-Jorge — Versión 9.26 · Enviar el pedido por WhatsApp sin editarlo

**Solo cambió `app.js`.** Subí los 4 archivos del .zip igual que siempre.
Para verificar: en el login tiene que decir **9.26 - 25/11/2026**.

## Enviar desde el pedido abierto
En **Ventas › Pedidos**, al tocar un pedido se abre con tres botones nuevos, arriba de
"Guardar correcciones":
- **Enviar por WhatsApp (elegir chat)**: abre WhatsApp con el texto del pedido listo y elegís
  el chat o el grupo.
- **Enviar al chat fijo**: solo si cargaste un número en Config › Reglas y ajustes.
- **Copiar el texto del pedido.**

No hace falta entrar a "Editar el pedido completo". El texto es el mismo que arma el editor
(el primer pedido de un cliente sale con el encabezado completo). El gerente también puede enviarlo.

---

# CRM-Jorge — Versión 9.25 · Mapa oscuro que carga y mensajes de ingreso claros

**Solo cambió `app.js`.** Subí los 4 archivos del .zip igual que siempre.
Para verificar: en el login tiene que decir **9.25 - 23/11/2026**.

## Mapa oscuro
El oscuro ahora se arma con las mismas imágenes de **Calles (OpenStreetMap)**, que son las que
te cargan bien, pasadas a colores oscuros. Mismo detalle de calles y nombres, con los puntos
bien visibles. Se dejó de usar el servidor anterior (CARTO), que fallaba.

## Ingreso
Si no se puede entrar, el mensaje ahora dice **con qué email se intentó** y el motivo exacto
(contraseña incorrecta, cuenta no asignada, etc.).

---

(Lo de la 9.24 sigue igual:)


**Solo cambió `app.js`.** Subí los 4 archivos del .zip como la vez pasada
(`app.js`, `index.html`, `estilos.css`, `sw.js`).
Para verificar: en el login tiene que decir **9.24 - 23/11/2026**.

---

## 1. La cuenta de Jorge vuelve a entrar (y los usuarios no fallan más)

**Qué pasó:** la ficha del usuario "Jorge" en la base no tenía el email guardado. Entraba gracias
a un mail escrito en el código, que saqué en la 9.23. Por eso decía "no tiene permisos".

**Arreglo:**
- Jorge vuelve a entrar con jledes.tf@gmail.com y su contraseña nueva, sin hacer nada.
- Al entrar, el sistema **guarda en la ficha de cada usuario su email y el identificador de su
  cuenta**. Desde ahí lo reconoce aunque se cambie la contraseña o el email.
- **Config › Usuarios** muestra el email de cada usuario:
  - "✓ vinculado": ya entró y quedó atado a su cuenta.
  - "se vincula en su próximo ingreso": todavía no entró con esta versión.
  - En rojo **"Sin email: no puede entrar"** si le falta: tocás **Email** y lo cargás.
- Si alguien entra con una cuenta que no está asignada, el mensaje dice **qué email usó** y
  qué tiene que hacer el administrador.
- Los vendedores nuevos que crees desde Config ya quedan con su email.

## 2. Informe por barrio

En **Informes**, nueva sección **POR BARRIO** (respeta el período y el vendedor elegido):
- **Ranking de barrios por facturado** (lo entregado en el período), con % de la zona, consumo
  semanal, clientes, freezers, inactivos y prospectos.
- **Barrios para darles atención:** muchos clientes inactivos, freezers sin reponer, muchos
  prospectos abiertos con pocos clientes (zona para cerrar), o freezers que rinden poco.
- **Elegís un barrio** y ves su puesto, facturado, consumo semanal y todos sus clientes con su
  categoría, más los prospectos abiertos.
- **Exportar barrios a Excel.**
- "Nueva Córdoba" y "Nueva Cordoba" cuentan como el mismo barrio.

## 3. Mapa

- Se sacó el fondo claro. Quedan **Oscuro HD** (por defecto) y **Calles (OpenStreetMap)**.
- El oscuro ahora usa **mosaicos de alta definición**: calles y nombres más nítidos y un poco más
  grandes, con más brillo y contraste, para que se lean sin perder el contraste de los puntos.

## 4. WhatsApp

- El pedido siempre tiene **"Enviar por WhatsApp (elegir chat)"**: abre la lista de chats y
  elegís dónde mandarlo (sirve para grupos).
- Si cargás un número en Config › Reglas y ajustes, aparece además **"Enviar al chat fijo"**.

---

## Probado

149 pruebas en el navegador simulado, sin errores (23 nuevas), incluido el caso real de la ficha
de Jorge sin email.
