import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gasto } from '../types';

type Props = {
  gasto: Gasto;
  onDeshacer: () => void;
};

export default function AvisoDeshacer({ gasto, onDeshacer }: Props) {
  return (
    <View style={styles.aviso}>
      <Text style={styles.texto}>Se eliminó «{gasto.descripcion}».</Text>
      <Pressable onPress={onDeshacer} hitSlop={8}>
        <Text style={styles.deshacer}>Deshacer</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  aviso: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#1f2937',
    elevation: 6,
  },
  texto: { flex: 1, color: '#ffffff', fontSize: 14 },
  deshacer: { color: '#a5b4fc', fontSize: 14, fontWeight: '700' },
});
