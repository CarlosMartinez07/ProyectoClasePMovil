import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { COLORES, OPCIONES_FILTRO } from '../constants';
import { FiltroCategoria } from '../types';

type Props = {
  filtroActivo: FiltroCategoria;
  onCambiarFiltro: (filtro: FiltroCategoria) => void;
  soloPendientes: boolean;
  onCambiarSoloPendientes: (valor: boolean) => void;
};

export default function FiltrosGastos({
  filtroActivo,
  onCambiarFiltro,
  soloPendientes,
  onCambiarSoloPendientes,
}: Props) {
  return (
    <View style={styles.contenedor}>
      <View style={styles.opciones}>
        {OPCIONES_FILTRO.map((opcion) => {
          const activa = opcion.valor === filtroActivo;
          return (
            <Pressable
              key={opcion.valor}
              style={[styles.opcion, activa && styles.opcionActiva]}
              onPress={() => onCambiarFiltro(opcion.valor)}
            >
              <Text style={[styles.textoOpcion, activa && styles.textoOpcionActiva]}>
                {opcion.etiqueta}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.filaSwitch}>
        <Text style={styles.textoSwitch}>Solo pendientes</Text>
        <Switch
          value={soloPendientes}
          onValueChange={onCambiarSoloPendientes}
          trackColor={{ true: COLORES.primario }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { marginTop: 20 },
  opciones: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcion: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.tarjeta,
  },
  opcionActiva: { backgroundColor: COLORES.primario, borderColor: COLORES.primario },
  textoOpcion: { fontSize: 14, color: COLORES.texto },
  textoOpcionActiva: { color: '#ffffff', fontWeight: '700' },
  filaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  textoSwitch: { fontSize: 15, color: COLORES.texto },
});
