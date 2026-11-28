import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  COLORES,
  PASO_PRESUPUESTO,
  PRESUPUESTO_MAXIMO,
  PRESUPUESTO_MINIMO,
} from '../constants';

type Props = {
  presupuesto: number;
  onAjustar: (cambio: number) => void;
};

export default function ControlPresupuesto({ presupuesto, onAjustar }: Props) {
  const enMinimo = presupuesto <= PRESUPUESTO_MINIMO;
  const enMaximo = presupuesto >= PRESUPUESTO_MAXIMO;

  return (
    <View style={styles.fila}>
      <Pressable
        style={[styles.boton, enMinimo && styles.inhabilitado]}
        disabled={enMinimo}
        onPress={() => onAjustar(-PASO_PRESUPUESTO)}
      >
        <Text style={styles.textoBoton}>−100</Text>
      </Pressable>
      <Pressable
        style={[styles.boton, enMaximo && styles.inhabilitado]}
        disabled={enMaximo}
        onPress={() => onAjustar(PASO_PRESUPUESTO)}
      >
        <Text style={styles.textoBoton}>+100</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 10, marginTop: 12 },
  boton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORES.primario,
  },
  inhabilitado: { opacity: 0.35 },
  textoBoton: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});
