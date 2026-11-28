import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../constants';

export default function PantallaCarga() {
  return (
    <View style={styles.contenedor}>
      <ActivityIndicator size="large" color={COLORES.primario} />
      <Text style={styles.texto}>Cargando gastos…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORES.fondo,
  },
  texto: { marginTop: 12, fontSize: 16, color: COLORES.textoSuave },
});
