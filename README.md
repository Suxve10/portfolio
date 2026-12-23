# Daniel Martínez

**Retail systems · Web development · Las Vegas, Nevada · English / Español**

I work in point-of-sale support and build web tools for retail teams. My experience configuring registers, troubleshooting equipment and training staff shapes the way I design a screen. I start with what someone needs to finish during a busy shift.

[**Explore the bilingual portfolio ↗**](https://suxve10.github.io/portfolio/)　 · 　[Try the inventory demo](https://suxve10.github.io/portfolio/#demo)　 · 　[View tests](stock.test.js)

## Featured work · Rubio’s Carnicería

One market operates two locations, Lake Mead and Tropicana. A shared product catalog makes browsing easier, but a manager still needs to know which store is running low. The same distinction matters when reviewing attendance or preparing a purchase order.

| Audience | Design decision | Reason |
| --- | --- | --- |
| Customers | Bilingual location menus and a quote request flow | Customers can find the correct store and see which location has a kitchen. |
| Employees | Mobile timekeeping and pay statements grouped together | Staff can find routine tasks without searching the customer site. |
| Managers | Store selection before inventory review | A count at one location should never overwrite the other store’s count. |

**My role** · I defined business requirements, directed the interfaces, reviewed bilingual content and tested workflows.

**Project stack** · WordPress, PHP, JavaScript, CSS, progressive web apps and GitHub Actions.

## Code sample · One product, two stores

This repository contains an independent demonstration built with fictional data. No production source, private routes, credentials, employee records or client screenshots are included. The demo has no backend and cannot submit orders.

```mermaid
flowchart LR
  A[Select a store] --> B[Validate counts]
  B --> C{At or below minimum?}
  C -->|Yes| D[Subtract stock and deliveries from target]
  C -->|No| E[No order]
  D --> F[Show zero or the remaining gap]
```

Try changing Store A from 6 packs to 9. At the original count, the recommendation is 14 packs because 4 are already on the way and the target is 24. At 9, the shelf is above the minimum of 8. The recommendation becomes zero. Switch stores and return to check that each location keeps its own count.

<details>
<summary><strong>Review the implementation</strong></summary>

- [stock.js](stock.js) validates whole quantities and returns a new state for the selected store. A rejected edit leaves the previous valid state intact.
- [index.html](index.html) renders the bilingual interface, an original SVG illustration and the interactive example. Changing language preserves the selected location.
- [stock.test.js](stock.test.js) covers six scenarios with Node’s built-in test runner.
- [GitHub Actions](https://github.com/Suxve10/portfolio/actions) runs the checks on pushes and pull requests.

</details>

<details>
<summary><strong>Run locally</strong></summary>

Open `index.html` in a browser. The demo requires no account or dependency installation. To run the tests with Node.js 22 or newer, use

```sh
node --test stock.test.js
```

Refreshing the browser resets all edits. A production inventory system would also need server-side permissions, durable storage and safeguards against duplicate submissions.

</details>

<details>
<summary><strong>Resumen en español</strong></summary>

Trabajo en soporte de puntos de venta y desarrollo herramientas bilingües para comercios. En Rubio’s Carnicería participé en el diseño de los procesos de atención al cliente, registro de turnos y control de inventario por sucursal.

La demostración usa datos ficticios. Puedes modificar las cantidades de una tienda sin cambiar las de la otra. Los pedidos sugeridos toman en cuenta las entregas que ya vienen en camino.

</details>
