import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { tematicaDe } from '../utils/temporadas';

/**
 * Decoraciones de temporada (fechas especiales).
 * ESTE ARCHIVO ESTÁ DUPLICADO en admin-acommerr y ecommerce-acommerr: si cambiás uno, copiá el otro.
 *
 * - CintaTemporada: cinta fina con el mensaje (sutil, se ve mientras dure la fecha).
 * - EfectoTemporada: nieve / confeti / corazones durante unos segundos al entrar (festivo).
 */

/** Cinta fina con el mensaje de la fecha especial. */
export const CintaTemporada = ({ tematica, mensaje, onCerrar, className = '' }) => {
    const t = tematicaDe(tematica);
    return (
        <div
            role="note"
            className={`relative flex items-center justify-center gap-2 px-10 py-2 rounded-xl text-sm font-semibold text-center ${className}`}
            style={{ backgroundColor: t.fondo, color: t.texto, boxShadow: `inset 0 0 0 1px ${t.acento}22` }}
        >
            <span aria-hidden="true">{t.emoji}</span>
            <span>{mensaje}</span>
            {onCerrar && (
                <button
                    type="button"
                    onClick={onCerrar}
                    aria-label="Cerrar mensaje"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center opacity-60 hover:opacity-100"
                    style={{ color: t.texto }}
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
};

const ESTILOS = `
@keyframes acm-caer { 0% { transform: translate3d(0,-10vh,0) rotate(0deg); opacity: 0; } 10% { opacity: 1; } 100% { transform: translate3d(var(--deriva),105vh,0) rotate(var(--giro)); opacity: 0.9; } }
@keyframes acm-desvanecer { 0%, 75% { opacity: 1; } 100% { opacity: 0; } }
`;

const DURACION_MS = 4500;

/**
 * Efecto festivo breve. Se dibuja una sola vez y se desvanece solo.
 * @param {boolean} contenido - true: se limita al contenedor (vista previa); false: toda la pantalla
 */
export const EfectoTemporada = ({ tematica, contenido = false, onFin }) => {
    const t = tematicaDe(tematica);
    const [visible, setVisible] = useState(true);
    const reducirMovimiento = typeof window !== 'undefined'
        && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const particulas = useMemo(() => Array.from({ length: t.efecto === 'confeti' ? 46 : 34 }, (_, i) => {
        const azar = (min, max) => min + Math.random() * (max - min);
        const colores = t.colores || ['#ffffff'];
        return {
            id: i,
            left: `${azar(0, 100)}%`,
            delay: `${azar(0, 1.6)}s`,
            dur: `${azar(2.4, 3.8)}s`,
            deriva: `${azar(-60, 60)}px`,
            giro: `${azar(-360, 360)}deg`,
            size: t.efecto === 'confeti' ? azar(6, 10) : azar(12, 20),
            color: colores[i % colores.length]
        };
    }), [t]);

    useEffect(() => {
        if (reducirMovimiento) { onFin?.(); return undefined; }
        const timer = setTimeout(() => { setVisible(false); onFin?.(); }, DURACION_MS);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!visible || reducirMovimiento) return null;

    return (
        <div
            aria-hidden="true"
            className={`${contenido ? 'absolute' : 'fixed'} inset-0 overflow-hidden pointer-events-none z-[60]`}
            style={{ animation: `acm-desvanecer ${DURACION_MS}ms ease-out forwards` }}
        >
            <style>{ESTILOS}</style>
            {particulas.map(p => (
                <span
                    key={p.id}
                    className="absolute top-0 block will-change-transform"
                    style={{
                        left: p.left,
                        '--deriva': p.deriva,
                        '--giro': p.giro,
                        animation: `acm-caer ${p.dur} linear ${p.delay} both`,
                        ...(t.efecto === 'confeti'
                            ? { width: p.size, height: p.size * 0.45, backgroundColor: p.color, borderRadius: 2 }
                            : t.efecto === 'nieve'
                                ? { fontSize: p.size, color: '#BFDBFE', textShadow: '0 0 2px #60A5FA', lineHeight: 1 }
                                : { fontSize: p.size, color: p.color, lineHeight: 1 })
                    }}
                >
                    {t.efecto === 'nieve' ? '❄' : t.efecto === 'corazones' ? '♥' : null}
                </span>
            ))}
        </div>
    );
};
