import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORES, COLORES_CATEGORIA, ETIQUETAS_CATEGORIA } from '../constants';
import { Gasto } from '../types';
import { formatearMonto } from '../utils';

type Props = {
  gasto: Gasto;
  posicion: number; // posición dentro de la lista que se está viendo (1, 2, 3…)
  onAlternarPagado: (id: number) => void;
  onEliminar: (id: number) => void;
};

export default function GastoItem({ gasto, posicion, onAlternarPagado, onEliminar }: Props) {
  return (
    <View style={styles.tarjeta}>
      <View style={styles.filaSuperior}>
        <Text style={styles.posicion}>{posicion}</Text>

        <View style={styles.info}>
          <Text style={styles.descripcion}>{gasto.descripcion}</Text>
          <View style={styles.filaEtiquetas}>
            <View style={[styles.chip, { backgroundColor: COLORES_CATEGORIA[gasto.categoria] }]}>
              <Text style={styles.textoChip}>{ETIQUETAS_CATEGORIA[gasto.categoria]}</Text>
            </View>
            <Text style={[styles.estado, gasto.pagado ? styles.pagado : styles.pendiente]}>
              {gasto.pagado ? 'Pagado' : 'Pendiente'}
            </Text>
          </View>
        </View>

        <Text style={styles.monto}>{formatearMonto(gasto.monto)}</Text>
      </View>

      <View style={styles.acciones}>
        <Pressable style={styles.botonAlternar} onPress={() => onAlternarPagado(gasto.id)}>
          <Text style={styles.textoAlternar}>
            {gasto.pagado ? 'Marcar como pendiente' : 'Marcar como pagado'}
          </Text>
        </Pressable>
        <Pressable style={styles.botonEliminar} onPress={() => onEliminar(gasto.id)}>
          <Text style={styles.textoEliminar}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: COLORES.tarjeta,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORES.borde,
    padding: 12,
  },
  filaSuperior: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  posicion: {
    width: 28,
    height: 28,
    borderRadius: 14,
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: '700',
    color: COLORES.textoSuave,
    backgroundColor: COLORES.fondo,
    overflow: 'hidden',
  },
  info: { flex: 1 },
  descripcion: { fontSize: 15, fontWeight: '600', color: COLORES.texto },
  filaEtiquetas: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  chip: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 10 },
  textoChip: { fontSize: 12, color: '#ffffff', fontWeight: '600' },
  estado: { fontSize: 12, fontWeight: '600' },
  pagado: { color: COLORES.verde },
  pendiente: { color: '#b45309' },
  monto: { fontSize: 15, fontWeight: '700', color: COLORES.texto },
  acciones: { flexDirection: 'row', gap: 8, marginTop: 10 },
  botonAlternar: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORES.primario,
  },
  textoAlternar: { fontSize: 13, fontWeight: '600', color: COLORES.primario },
  botonEliminar: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORES.peligro,
  },
  textoEliminar: { fontSize: 13, fontWeight: '600', color: COLORES.peligro },
});
