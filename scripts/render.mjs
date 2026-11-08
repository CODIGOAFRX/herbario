// Escribe en index.html lo que sale de app/datos/plantas.json: el año de la portada, los doce
// meses, la regla del año, las regiones, el calendario y el catálogo. Funciones puras: las usan el
// build y los tests.
import { rangoMeses, mesesDeFlor, MESES } from '../app/floracion.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = n => `${(n * 100).toFixed(2)}%`;
const media = id => `media/${id}`;
const num = n => String(n).padStart(2, '0');

export function porId(datos) {
    return Object.fromEntries(datos.plantas.map(p => [p.id, p]));
}

function credito(p) {
    const o = p.obra;
    return `${o.autor}, ${o.titulo}${o.lugar ? `, ${o.lugar}` : ''}, ${o.anio}`;
}

// La lámina rehecha con sus recortes: la planta y sus detalles en el sitio que tenían en el papel
function lamina(p, { carga = 'lazy', clase = 'lamina' } = {}) {
    const [w, h] = p.lamina;
    const pl = p.planta;
    const detalles = p.detalles.map((d, i) =>
        `<img class="${clase}__detalle" src="${media(p.id)}/detalle-${i + 1}.webp" alt="" width="${d.px[0]}" height="${d.px[1]}"` +
        ` loading="${carga}" decoding="async" style="left:${pct(d.x)};top:${pct(d.y)};width:${pct(d.w)}" data-i="${i}">`).join('');
    // En el móvil la lámina se acerca a su planta: --cx/--cy es el centro de la planta y --zoom lo que
    // hay que ampliar para que la planta llene el hueco (los detalles de los márgenes quedan fuera).
    // --pie es la altura del tallo donde va la tira de papel engomado que lo sujeta al pliego.
    const zoom = Math.min(0.92 / pl.h, 0.96 / pl.w, 1.9).toFixed(3);
    return `<figure class="${clase}" style="aspect-ratio:${w} / ${h};--cx:${(pl.x + pl.w / 2).toFixed(3)};--cy:${(pl.y + pl.h / 2).toFixed(3)};--pie:${(pl.y + pl.h * 0.8).toFixed(3)};--zoom:${zoom}" data-planta="${p.id}">` +
        `<div class="${clase}__sombra" style="left:${pct(pl.x)};top:${pct(pl.y)};width:${pct(pl.w)};height:${pct(pl.h)};--recorte:url(${media(p.id)}/planta-700.webp)" aria-hidden="true"></div>` +
        `<img class="${clase}__planta" src="${media(p.id)}/planta-1400.webp" srcset="${media(p.id)}/planta-700.webp 700w, ${media(p.id)}/planta-1400.webp 1400w"` +
        ` sizes="(max-width: 860px) 80vw, 45vw" width="${pl.px[0]}" height="${pl.px[1]}" loading="${carga}" decoding="async"` +
        ` alt="${esc(p.nombre)} (${esc(p.latinLamina)}), de la lámina de ${esc(p.obra.autor)}"` +
        ` style="left:${pct(pl.x)};top:${pct(pl.y)};width:${pct(pl.w)}">` +
        detalles +
        `<figcaption class="sr-only">${esc(credito(p))}</figcaption></figure>`;
}

function floracionLista(p, regiones) {
    return Object.entries(p.floracion)
        .map(([r, m]) => `<li><span>${esc(regiones[r])}</span> <span>${rangoMeses(m)}</span></li>`).join('');
}

const FASES = ['Brota', 'Florece', 'Da fruto', 'Se seca'];

// Papel de estraza que cambia con la estación: gris de trapo en invierno, crudo en primavera, tostado en
// verano, ocre en otoño. Sin JavaScript, cada mes tiene el suyo; con las escenas, se funden con el scroll.
export const PAPELES = ['#e3dfd5', '#e4dfd2', '#e5dfcd', '#e7dfc8', '#e9dec2', '#eadbba',
    '#ebd8b2', '#e9d5ad', '#e6d0a9', '#e2c9a2', '#ded0b6', '#e1dcd0'];

export function escenas(datos) {
    const id = porId(datos);
    return datos.meses.map((m, i) => {
        const [prota, ...otras] = m.plantas.map(x => id[x]);
        const estado = prota.estado === 'fruto'
            ? `En ${m.id} no florece: da fruto.`
            : `En ${m.id} está en flor.`;
        return `<article class="mes" id="${m.id}" data-estado="${prota.estado}" style="--letras:${m.nombre.length};--papel-mes:${PAPELES[i]}" aria-labelledby="t-${m.id}">
  <div class="mes__escena">
    <div class="mes__cabeza">
      <p class="mes__sello" aria-hidden="true"><span>N.º</span>${num(m.numero)}</p>
      <h2 class="mes__nombre" id="t-${m.id}">${m.nombre}</h2>
      <p class="mes__luz">${m.estacion} · ${m.luz} de luz el día 15 en Madrid</p>
    </div>
    <div class="marco">${lamina(prota, { carga: i === 0 ? 'eager' : 'lazy' })}</div>
    <div class="etiqueta">
      <p class="etiqueta__cabecera" aria-hidden="true"><span>Herbario del año</span><span>Pliego ${num(m.numero)}</span></p>
      <ol class="fases" aria-label="Fases de la lámina">${FASES.map((f, k) => `<li data-fase="${k}">${f}</li>`).join('')}</ol>
      <p class="etiqueta__latin"><i translate="no">${esc(prota.latin)}</i></p>
      <h3 class="etiqueta__nombre">${esc(prota.nombre)}</h3>
      <p class="etiqueta__estado">${esc(estado)} ${esc(prota.familia)}.</p>
      <p class="etiqueta__texto">${esc(prota.texto)}</p>
      <ul class="etiqueta__flor" aria-label="Floración por región">${floracionLista(prota, datos.regiones)}</ul>
      <p class="etiqueta__fuente"><span>Lámina</span> ${esc(prota.obra.autor)}, <i>${esc(prota.obra.titulo)}</i>, ${esc(prota.obra.anio)}</p>
      <button class="boton boton--linea boton-guardar" type="button" data-guardar="${prota.id}" hidden>Guardar en mi herbario</button>
    </div>
    <ul class="mes__tambien" aria-label="También en ${m.id}">${otras.map(p =>
        `<li><img src="${media(p.id)}/planta-700.webp" alt="" width="${p.planta.px[0]}" height="${p.planta.px[1]}" loading="lazy" decoding="async">` +
        `<span><i translate="no">${esc(p.latin)}</i> ${esc(p.nombre)}</span></li>`).join('')}</ul>
  </div>
</article>`;
    }).join('\n');
}

// Regla del año: un enlace por mes (la navegación del motor de escenas)
export function ruta(datos) {
    return datos.meses.map(m => `<li><a href="#${m.id}" data-mes="${m.numero}"><span class="ruta__mes">${m.nombre}</span><span class="ruta__num" aria-hidden="true">${num(m.numero)}</span><span class="ruta__inicial" aria-hidden="true">${m.nombre[0]}</span></a></li>`).join('');
}

// Portada: el año de un vistazo. Las doce protagonistas en fila sobre una línea de tierra, como en un
// estante de especímenes; cada una lleva a su mes. Con JavaScript, sólo el mes de hoy va en color.
export function portada(datos) {
    const id = porId(datos);
    return datos.meses.map((m, i) => {
        const p = id[m.plantas[0]];
        return `<li data-mes="${m.numero}"><a href="#${m.id}">` +
            `<img src="${media(p.id)}/planta-700.webp" alt="" width="${p.planta.px[0]}" height="${p.planta.px[1]}"${i < 6 ? '' : ' loading="lazy"'} decoding="async">` +
            `<span class="portada__mes">${m.nombre}</span><span class="sr-only">: ${esc(p.nombre)}</span></a></li>`;
    }).join('');
}

// Las cuatro fases de cada escena, enseñadas con una planta de verdad (la protagonista de mayo)
export function fases(datos) {
    const p = porId(datos)[datos.meses[4].plantas[0]];
    const img = (src, clase, extra = '') => `<img class="${clase}" src="${src}" alt="" loading="lazy" decoding="async"${extra}>`;
    const planta = `${media(p.id)}/planta-700.webp`;
    const tam = ` width="${p.planta.px[0]}" height="${p.planta.px[1]}"`;
    const detalles = p.detalles.slice(0, 2).map((d, i) => img(`${media(p.id)}/detalle-${i + 1}.webp`, `fase__detalle fase__detalle--${i + 1}`, ` width="${d.px[0]}" height="${d.px[1]}"`)).join('');
    const tarjetas = [
        ['I', 'Brota', 'La planta sube desde la raíz, todavía en tinta.', img(planta, 'fase__planta fase__planta--brota', tam)],
        ['II', 'Florece', 'Llega el color, como lo daban a mano los iluminadores.', img(planta, 'fase__planta', tam)],
        ['III', 'Da fruto', 'Entran las figuras de detalle: la flor abierta, el fruto, la semilla.', img(planta, 'fase__planta', tam) + detalles],
        ['IV', 'Se seca', 'La lámina amarillea y queda prensada en el pliego.', img(planta, 'fase__planta fase__planta--seca', tam)],
    ];
    return tarjetas.map(([n, t, d, figura], i) =>
        `<div class="fase" style="--i:${i}"><div class="fase__figura" aria-hidden="true">${figura}</div>` +
        `<dt><span class="fase__num">${n}</span>${t}</dt><dd>${d}</dd></div>`).join('\n');
}

export function opciones(datos) {
    return Object.entries(datos.regiones).map(([k, v], i) =>
        `<label class="region"><input type="radio" name="region" value="${k}"${i === 2 ? ' checked' : ''}> <span>${esc(v)}</span></label>`).join('');
}

// Calendario de cuaderno de campo: por estaciones, cada planta con sus meses de flor entintados
const INICIALES = MESES.map(m => m[0].toUpperCase());

function barra(meses) {
    return `<span class="carta__barra" aria-hidden="true">${INICIALES.map((_, k) =>
        `<span${meses.includes(k + 1) ? ' class="es-flor"' : ''} style="--m:${k}"></span>`).join('')}</span>`;
}

export function calendario(datos) {
    const grupos = [['Invierno', [12, 1, 2]], ['Primavera', [3, 4, 5]], ['Verano', [6, 7, 8]], ['Otoño', [9, 10, 11]]];
    const usadas = new Set();
    return grupos.map(([nombre, meses]) => {
        const plantas = datos.plantas.filter(p => {
            if (usadas.has(p.id)) return false;
            const primero = mesesDeFlor(p);
            // Cada planta va a la estación en la que empieza a florecer
            const tr = primero.length === 12 ? 1 : (primero.find(m => !primero.includes(m === 1 ? 12 : m - 1)) ?? primero[0]);
            if (!meses.includes(tr)) return false;
            usadas.add(p.id);
            return true;
        });
        return `<section class="carta__grupo" aria-labelledby="c-${nombre}">
  <h3 id="c-${nombre}">${nombre}</h3>
  <p class="carta__cabeza" aria-hidden="true"><span></span><span class="carta__barra">${INICIALES.map(l => `<span>${l}</span>`).join('')}</span></p>
  <ul>${plantas.map(p => `<li><span class="carta__planta">${esc(p.nombre)} <i translate="no">${esc(p.latin)}</i></span>${barra(mesesDeFlor(p))}<span class="carta__meses">${rangoMeses(mesesDeFlor(p))}</span>` +
        `<span class="carta__donde">${Object.entries(p.floracion).map(([r, m]) => `${esc(datos.regiones[r])}, ${rangoMeses(m)}`).join(' · ')}</span></li>`).join('')}</ul>
</section>`;
    }).join('\n');
}

// Catálogo: cada lámina entera con su etiqueta
export function catalogo(datos) {
    return datos.plantas.map(p => `<li class="ficha">
  <a href="${esc(p.bhl)}" class="ficha__imagen"><img src="${media(p.id)}/lamina-900.webp" alt="Lámina de ${esc(p.nombre.toLowerCase())}, ${esc(p.obra.titulo)}" width="${Math.round(900 * p.lamina[0] / p.lamina[1])}" height="900" loading="lazy" decoding="async"></a>
  <p class="ficha__latin"><i translate="no">${esc(p.latinLamina)}</i></p>
  <p class="ficha__nombre">${esc(p.nombre)}</p>
  <p class="ficha__fuente">${esc(MESES[datos.meses.findIndex(m => m.plantas.includes(p.id))])} · ${esc(p.obra.autor)},&nbsp;${esc(p.obra.anio)}</p>
</li>`).join('\n');
}

export function rellenar(html, datos) {
    return html
        .replace('{{PORTADA}}', portada(datos))
        .replace('{{FASES}}', fases(datos))
        .replace('{{MESES}}', escenas(datos))
        .replace('{{RUTA}}', ruta(datos))
        .replace('{{REGIONES}}', opciones(datos))
        .replace('{{CALENDARIO}}', calendario(datos))
        .replace('{{LAMINAS}}', catalogo(datos));
}
