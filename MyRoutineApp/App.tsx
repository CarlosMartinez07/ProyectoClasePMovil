import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AvisoDeshacer from './components/AvisoDeshacer';
import ControlPresupuesto from './components/ControlPresupuesto';
import FiltrosGastos from './components/FiltrosGastos';
import FormularioGasto from './components/FormularioGasto';
import ListaGastos from './components/ListaGastos';
import PantallaCarga from './components/PantallaCarga';
import ResumenCard from './components/ResumenCard';
import {
  CATEGORIAS,
  COLORES,
  GASTOS_INICIALES,
  MS_AVISO,
  MS_CARGA,
  PRESUPUESTO_INICIAL,
  PRESUPUESTO_MAXIMO,
  PRESUPUESTO_MINIMO,
  SIGUIENTE_ID_INICIAL,
} from './constants';
import {
  Categoria,
  CategoriaMayor,
  FiltroCategoria,
  Gasto,
  GastoEliminado,
} from './types';
import { existeDuplicado, redondear, sumarMontos } from './utils';

export default function App() {
  // ---------- Estado (solo lo que NO se puede calcular) ----------
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [presupuesto, setPresupuesto] = useState<number>(PRESUPUESTO_INICIAL);
  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas');
  const [soloPendientes, setSoloPendientes] = useState<boolean>(false);
  // null = no hay nada que deshacer
  const [eliminado, setEliminado] = useState<GastoEliminado | null>(null);
  const [siguienteId, setSiguienteId] = useState<number>(SIGUIENTE_ID_INICIAL);

  // ---------- Efectos ----------
  // Carga simulada: una sola vez ([]), y se limpia el temporizador.
  useEffect(() => {
    const temporizador = setTimeout(() => {
      setGastos(GASTOS_INICIALES);
      setCargando(false);
    }, MS_CARGA);
    return () => clearTimeout(temporizador);
  }, []);

  // Aviso de deshacer: se reinicia cada vez que cambia `eliminado`.
  // La limpieza cancela el temporizador anterior, así no cierra el aviso nuevo.
  useEffect(() => {
    if (eliminado === null) return undefined;
    const temporizador = setTimeout(() => setEliminado(null), MS_AVISO);
    return () => clearTimeout(temporizador);
  }, [eliminado]);

  // ---------- Valores derivados (useMemo con dependencias exactas) ----------
  const gastosVisibles = useMemo(
    () =>
      gastos.filter(
        (gasto) =>
          (filtroCategoria === 'todas' || gasto.categoria === filtroCategoria) &&
          (!soloPendientes || !gasto.pagado)
      ),
    [gastos, filtroCategoria, soloPendientes]
  );

  const totalGastado = useMemo(() => sumarMontos(gastos), [gastos]);

  const totalPendiente = useMemo(
    () => sumarMontos(gastos.filter((gasto) => !gasto.pagado)),
    [gastos]
  );

  const totalVisible = useMemo(() => sumarMontos(gastosVisibles), [gastosVisibles]);

  const porcentajeUsado = useMemo(
    () => (totalGastado / presupuesto) * 100,
    [totalGastado, presupuesto]
  );

  const excedente = useMemo(
    () => Math.max(0, redondear(totalGastado - presupuesto)),
    [totalGastado, presupuesto]
  );

  // Un solo cálculo recorre las categorías (sin repetir cuatro veces la misma cuenta).
  const totalesPorCategoria = useMemo(
    () =>
      CATEGORIAS.map(
        (categoria): CategoriaMayor => ({
          categoria,
          monto: sumarMontos(gastos.filter((gasto) => gasto.categoria === categoria)),
        })
      ),
    [gastos]
  );

  // Con ">" estricto, en un empate gana la primera en el orden de los filtros.
  const categoriaMayor = useMemo(
    () =>
      totalesPorCategoria.reduce<CategoriaMayor | null>(
        (mayor, actual) =>
          actual.monto > 0 && (mayor === null || actual.monto > mayor.monto) ? actual : mayor,
        null
      ),
    [totalesPorCategoria]
  );

  // ---------- Acciones (siempre crean arreglos nuevos) ----------
  const ajustarPresupuesto = (cambio: number) => {
    setPresupuesto((anterior) =>
      Math.min(PRESUPUESTO_MAXIMO, Math.max(PRESUPUESTO_MINIMO, anterior + cambio))
    );
  };

  const alternarPagado = (id: number) => {
    setGastos((anteriores) =>
      anteriores.map((gasto) => (gasto.id === id ? { ...gasto, pagado: !gasto.pagado } : gasto))
    );
  };

  const eliminarGasto = (id: number) => {
    const indice = gastos.findIndex((gasto) => gasto.id === id);
    const gasto = gastos.find((item) => item.id === id);
    if (gasto === undefined) return;
    const anterior = indice > 0 ? gastos[indice - 1] : undefined;

    setEliminado({ gasto, idAnterior: anterior === undefined ? null : anterior.id });
    setGastos((anteriores) => anteriores.filter((item) => item.id !== id));
  };

  const deshacerEliminacion = () => {
    if (eliminado === null) return;
    const { gasto, idAnterior } = eliminado;
    setGastos((anteriores) => {
      // Se reinserta justo después del gasto que lo precedía (o al inicio).
      const posicionAnterior =
        idAnterior === null ? -1 : anteriores.findIndex((item) => item.id === idAnterior);
      const destino = posicionAnterior + 1;
      return [...anteriores.slice(0, destino), gasto, ...anteriores.slice(destino)];
    });
    setEliminado(null);
  };

  const agregarGasto = (descripcion: string, monto: number, categoria: Categoria) => {
    const nuevo: Gasto = { id: siguienteId, descripcion, categoria, monto, pagado: false };
    setSiguienteId((anterior) => anterior + 1);
    setGastos((anteriores) => [nuevo, ...anteriores]);

    // Si el filtro actual ocultaría el gasto nuevo, se vuelve a "Todas".
    if (filtroCategoria !== 'todas' && filtroCategoria !== categoria) {
      setFiltroCategoria('todas');
    }
    // Si se agrega algo igual a lo recién eliminado, ya no se puede deshacer
    // (quedaría un duplicado en la misma categoría).
    if (eliminado !== null && existeDuplicado([eliminado.gasto], descripcion, categoria)) {
      setEliminado(null);
    }
  };

  // ---------- Pantalla ----------
  // Todos los hooks ya se llamaron arriba; recién ahora se puede salir antes.
  if (cargando) return <PantallaCarga />;

  return (
    <View style={styles.raiz}>
      <ScrollView
        contentContainerStyle={styles.contenido}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <Text style={styles.titulo}>Mis gastos de la semana</Text>

        <ResumenCard
          presupuesto={presupuesto}
          totalGastado={totalGastado}
          totalPendiente={totalPendiente}
          totalVisible={totalVisible}
          porcentajeUsado={porcentajeUsado}
          excedente={excedente}
          categoriaMayor={categoriaMayor}
        />

        <ControlPresupuesto presupuesto={presupuesto} onAjustar={ajustarPresupuesto} />

        <FiltrosGastos
          filtroActivo={filtroCategoria}
          onCambiarFiltro={setFiltroCategoria}
          soloPendientes={soloPendientes}
          onCambiarSoloPendientes={setSoloPendientes}
        />

        <ListaGastos
          gastos={gastosVisibles}
          filtro={filtroCategoria}
          soloPendientes={soloPendientes}
          onAlternarPagado={alternarPagado}
          onEliminar={eliminarGasto}
        />

        <FormularioGasto gastos={gastos} onAgregar={agregarGasto} />
      </ScrollView>

      {eliminado !== null && (
        <AvisoDeshacer gasto={eliminado.gasto} onDeshacer={deshacerEliminacion} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: COLORES.fondo },
  contenido: { padding: 16, paddingTop: 56, paddingBottom: 120 },
  titulo: { fontSize: 24, fontWeight: '800', color: COLORES.texto, marginBottom: 16 },
});
