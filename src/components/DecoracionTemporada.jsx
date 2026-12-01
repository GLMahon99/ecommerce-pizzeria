import { useEffect, useState } from 'react';
import { useTenant } from '../context/TenantContext';
import { CintaTemporada, EfectoTemporada } from './Temporada';

// sessionStorage puede fallar (modo privado, bloqueado): en ese caso se comporta como si nunca se hubiera visto
const leer = (clave) => { try { return sessionStorage.getItem(clave); } catch { return null; } };
const guardar = (clave) => { try { sessionStorage.setItem(clave, '1'); } catch { /* sin almacenamiento */ } };

/**
 * Decoración de la fecha especial vigente (la define el superadmin; el local puede apagarla).
 * - Cinta con el mensaje mientras dure la fecha (se puede cerrar hasta la próxima visita).
 * - Efecto festivo breve una sola vez por visita.
 */
const Decoracion = ({ temporada, base }) => {
    const [cerrada, setCerrada] = useState(() => !!leer(`${base}-cerrada`));
    // El efecto se decide una vez al montar: si ya se vio en esta visita, no se repite
    // (se marca como visto apenas arranca, así no se repite aunque el cliente navegue antes de que termine)
    const [mostrarEfecto] = useState(() => !leer(`${base}-efecto`));
    useEffect(() => {
        if (mostrarEfecto) guardar(`${base}-efecto`);
    }, [mostrarEfecto, base]);

    return (
        <>
            {!cerrada && (
                <CintaTemporada
                    className="mt-3 fade-in"
                    tematica={temporada.tematica}
                    mensaje={temporada.mensaje}
                    onCerrar={() => { guardar(`${base}-cerrada`); setCerrada(true); }}
                />
            )}
            {mostrarEfecto && (
                <EfectoTemporada tematica={temporada.tematica} />
            )}
        </>
    );
};

// Se monta recién cuando la tienda cargó su configuración (y se reinicia si cambia la fecha vigente)
const DecoracionTemporada = () => {
    const { tenant } = useTenant();
    const temporada = tenant?.temporada;
    if (!temporada || !tenant?.slug) return null;
    const base = `acm-temporada-${tenant.slug}-${temporada.id}`;
    return <Decoracion key={base} temporada={temporada} base={base} />;
};

export default DecoracionTemporada;
