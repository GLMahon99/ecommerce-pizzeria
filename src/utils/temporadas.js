/**
 * Temáticas de las fechas especiales (decoraciones de temporada).
 * ESTE ARCHIVO ESTÁ DUPLICADO en admin-acommerr y ecommerce-acommerr: si cambiás uno, copiá el otro.
 */
export const TEMATICAS = {
    navidad: { nombre: 'Navidad', emoji: '🎄', fondo: '#EEF7F0', texto: '#14532D', acento: '#B91C1C', efecto: 'nieve' },
    anio_nuevo: { nombre: 'Año Nuevo', emoji: '🥂', fondo: '#FBF6E6', texto: '#713F12', acento: '#CA8A04', efecto: 'confeti', colores: ['#CA8A04', '#FACC15', '#FDE68A', '#A16207'] },
    dia_madre: { nombre: 'Día de la Madre', emoji: '💐', fondo: '#FDF0F6', texto: '#831843', acento: '#DB2777', efecto: 'corazones', colores: ['#DB2777', '#F472B6', '#FBCFE8'] },
    dia_padre: { nombre: 'Día del Padre', emoji: '👔', fondo: '#EEF4FE', texto: '#1E3A8A', acento: '#2563EB', efecto: 'corazones', colores: ['#2563EB', '#60A5FA', '#BFDBFE'] },
    hot_sale: { nombre: 'Hot Sale', emoji: '🔥', fondo: '#FFF1EB', texto: '#7C2D12', acento: '#EA580C', efecto: 'confeti', colores: ['#EA580C', '#F97316', '#FDBA74', '#DC2626'] },
    black_friday: { nombre: 'Black Friday', emoji: '🛍️', fondo: '#18181B', texto: '#FAFAFA', acento: '#FACC15', efecto: 'confeti', colores: ['#FACC15', '#FAFAFA', '#71717A'] },
    halloween: { nombre: 'Halloween', emoji: '🎃', fondo: '#FFF4E8', texto: '#431407', acento: '#EA580C', efecto: 'confeti', colores: ['#EA580C', '#7C3AED', '#1C1917'] },
    generica: { nombre: 'Genérica', emoji: '✨', fondo: '#F4F1FE', texto: '#3B0764', acento: '#7C3AED', efecto: 'confeti', colores: ['#7C3AED', '#A78BFA', '#F472B6', '#FACC15'] }
};

export const tematicaDe = (clave) => TEMATICAS[clave] || TEMATICAS.generica;
