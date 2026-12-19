"use strict";
/** Contagens agregadas. O núcleo não recebe elemento, texto, URL, identidade ou evento do navegador. */
var Effort;
(function (Effort) {
    function create() {
        let running = false, visible = false, last = 0, milliseconds = 0;
        const counts = { activation: 0, edit: 0, switch: 0 };
        function advance(now) {
            if (!Number.isFinite(now) || now < last)
                throw Error('Relógio inválido');
            if (running && visible)
                milliseconds += now - last;
            last = now;
        }
        function clear() {
            running = visible = false;
            last = milliseconds = counts.activation = counts.edit = counts.switch = 0;
        }
        return Object.freeze({
            clear,
            start(now, shown) { clear(); advance(now); running = true; visible = shown; },
            visibility(now, shown) { if (running) {
                advance(now);
                visible = shown;
            } },
            stop(now) { if (running) {
                advance(now);
                running = false;
            } },
            record(kind) {
                if (running && visible && Object.hasOwn(counts, kind))
                    counts[kind]++;
            },
            read(now) { advance(now); return Object.freeze({ ...counts, milliseconds, running }); }
        });
    }
    Effort.create = create;
})(Effort || (Effort = {}));
Object.assign(globalThis, { Effort });
