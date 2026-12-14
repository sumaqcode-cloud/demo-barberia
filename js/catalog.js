/* =========================================================
   catalog.js — Carta de servicios, estilos, barberos y opiniones
   Todo se dibuja a partir de config/site-config.js
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;

    /* ---------- La carta (pestañas + lista con precios) ---------- */
    var tabs = document.querySelector('[data-carta-tabs]');
    var list = document.querySelector('[data-carta-list]');

    function renderList(catId) {
        var items = (cfg.services || []).filter(function (s) { return s.category === catId; });
        list.innerHTML = items.map(function (s) {
            var msg = (cfg.messages.servicio || 'Hola, quiero reservar: ') + s.name + ' (' + SC.money(s.price) + ')';
            return '<li class="carta-item">' +
                '<div class="carta-line">' +
                    '<h3>' + esc(s.name) + (s.tag ? ' <span class="carta-tag">' + esc(s.tag) + '</span>' : '') + '</h3>' +
                    '<span class="carta-dots" aria-hidden="true"></span>' +
                    '<strong class="carta-price">' + SC.money(s.price) + '</strong>' +
                '</div>' +
                '<div class="carta-meta">' +
                    '<p>' + esc(s.description) + ' <span class="carta-time">· ' + esc(s.duration) + '</span></p>' +
                    '<a class="carta-book" href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">Reservar</a>' +
                '</div>' +
            '</li>';
        }).join('');
    }

    if (tabs && list) {
        tabs.innerHTML = (cfg.categories || []).map(function (c, i) {
            return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
        }).join('');
        tabs.addEventListener('click', function (e) {
            var b = e.target.closest('button[data-cat]');
            if (!b) return;
            tabs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
            renderList(b.getAttribute('data-cat'));
        });
        if (cfg.categories && cfg.categories.length) renderList(cfg.categories[0].id);
    }

    /* ---------- Estilos ---------- */
    var styles = document.querySelector('[data-styles]');
    if (styles) {
        styles.innerHTML = (cfg.styles || []).map(function (s) {
            var msg = 'Hola, me gustaría un corte estilo ' + s.name + '. ¿Tienen disponibilidad?';
            return '<a class="estilo-card reveal" href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">' +
                '<img src="' + esc(s.image) + '" alt="Ilustración del estilo ' + esc(s.name) + '" width="300" height="300" loading="lazy">' +
                '<span class="estilo-name">' + esc(s.name) + '</span>' +
                '<span class="estilo-ask">Lo quiero →</span>' +
            '</a>';
        }).join('');
    }

    /* ---------- Barberos ---------- */
    var barbers = document.querySelector('[data-barbers]');
    if (barbers) {
        barbers.innerHTML = (cfg.barbers || []).map(function (b) {
            var initials = b.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2);
            return '<article class="barbero reveal">' +
                '<div class="barbero-mono" aria-hidden="true">' + esc(initials) + '</div>' +
                '<h3>' + esc(b.name) + '</h3>' +
                '<p>' + esc(b.role) + '</p>' +
                '<span class="barbero-years">' + esc(b.years) + '</span>' +
            '</article>';
        }).join('');
    }

    /* ---------- Opiniones ---------- */
    var tst = document.querySelector('[data-testimonials]');
    if (tst) {
        tst.innerHTML = (cfg.testimonials || []).map(function (t) {
            return '<figure class="testimonio reveal">' +
                '<div class="stars" aria-label="5 de 5 estrellas">★★★★★</div>' +
                '<blockquote>“' + esc(t.text) + '”</blockquote>' +
                '<figcaption>— ' + esc(t.name) + '</figcaption>' +
            '</figure>';
        }).join('');
    }

    /* ---------- Opciones del formulario ---------- */
    var sel = document.querySelector('[data-service-select]');
    if (sel) {
        (cfg.categories || []).forEach(function (c) {
            var og = document.createElement('optgroup');
            og.label = c.name;
            (cfg.services || []).filter(function (s) { return s.category === c.id; }).forEach(function (s) {
                var o = document.createElement('option');
                o.value = s.name + ' (' + SC.money(s.price) + ')';
                o.textContent = s.name + ' — ' + SC.money(s.price);
                og.appendChild(o);
            });
            sel.appendChild(og);
        });
    }
    var bsel = document.querySelector('[data-barber-select]');
    if (bsel) {
        (cfg.barbers || []).forEach(function (b) {
            var o = document.createElement('option');
            o.value = o.textContent = b.name;
            bsel.appendChild(o);
        });
    }
})();
