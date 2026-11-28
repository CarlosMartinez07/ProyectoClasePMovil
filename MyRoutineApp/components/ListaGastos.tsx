import { StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../constants';
import { FiltroCategoria, Gasto } from '../types';
import { mensajeListaVacia } from '../utils';
import GastoItem from './GastoItem';

type Props = {
  gastos: Gasto[]; // ya filtrados
  filtro: FiltroCategoria;
  soloPendientes: boolean;
  onAlternarPagado: (id: number) => void;
  onEliminar: (id: number) => void;
};

export default function ListaGastos({
  gastos,
  filtro,
  soloPendientes,
  onAlternarPagado,
  onEliminar,
}: Props) {
  if (gastos.length === 0) {
    return (
      <View style={styles.vacio}>
        <Text style={styles.textoVacio}>{mensajeListaVacia(filtro, soloPendientes)}</Text>
      </View>
    );
  }

  return (
    <View style={styles.lista}>
      {gastos.map((gasto, indice) => (
        <GastoItem
          key={gasto.id}
          gasto={gasto}
          posicion={indice + 1}
          onAlternarPagado={onAlternarPagado}
          onEliminar={onEliminar}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  lista: { gap: 10, marginTop: 16 },
  vacio: {
    marginTop: 16,
    padding: 24,
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORES.borde,
  },
  textoVacio: { fontSize: 15, color: COLORES.textoSuave, textAlign: 'center' },
});
