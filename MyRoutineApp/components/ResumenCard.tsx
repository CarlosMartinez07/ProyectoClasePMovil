import { StyleSheet, Text, View } from 'react-native';
import { COLORES, ETIQUETAS_CATEGORIA } from '../constants';
import { CategoriaMayor } from '../types';
import { formatearMonto } from '../utils';

type Props = {
  presupuesto: number;
  totalGastado: number;
  totalPendiente: number;
  totalVisible: number;
  porcentajeUsado: number;
  excedente: number;
  categoriaMayor: CategoriaMayor | null;
};

// Verde < 70 %, amarillo de 70 % a 100 %, rojo > 100 %.
const colorDeBarra = (porcentaje: number): string => {
  if (porcentaje > 100) return COLORES.rojo;
  if (porcentaje >= 70) return COLORES.amarillo;
  return COLORES.verde;
};

export default function ResumenCard({
  presupuesto,
  totalGastado,
  totalPendiente,
  totalVisible,
  porcentajeUsado,
  excedente,
  categoriaMayor,
}: Props) {
  // La barra nunca pasa del 100 % de ancho de la tarjeta.
  const anchoBarra = Math.min(porcentajeUsado, 100);

  return (
    <View style={styles.tarjeta}>
      <Fila etiqueta="Total gastado" valor={formatearMonto(totalGastado)} />
      <Fila etiqueta="Pendiente de pago" valor={formatearMonto(totalPendiente)} />
      <Fila etiqueta="Total de la lista visible" valor={formatearMonto(totalVisible)} />

      <View style={styles.separador} />

      <Fila etiqueta="Presupuesto semanal" valor={formatearMonto(presupuesto)} />
      <View style={styles.pista}>
        <View
          style={[
            styles.relleno,
            { width: `${anchoBarra}%`, backgroundColor: colorDeBarra(porcentajeUsado) },
          ]}
        />
      </View>
      <Text style={styles.porcentaje}>{porcentajeUsado.toFixed(1)} % del presupuesto usado</Text>
      {excedente > 0 && (
        <Text style={styles.excedido}>
          Excedió el presupuesto por {formatearMonto(excedente)}
        </Text>
      )}

      <View style={styles.separador} />

      <Fila
        etiqueta="Categoría con mayor gasto"
        valor={
          categoriaMayor === null
            ? 'Sin gastos'
            : `${ETIQUETAS_CATEGORIA[categoriaMayor.categoria]} · ${formatearMonto(categoriaMayor.monto)}`
        }
      />
    </View>
  );
}

type FilaProps = { etiqueta: string; valor: string };

function Fila({ etiqueta, valor }: FilaProps) {
  return (
    <View style={styles.fila}>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <Text style={styles.valor}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: COLORES.tarjeta,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORES.borde,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 3,
  },
  etiqueta: { fontSize: 14, color: COLORES.textoSuave, flexShrink: 1 },
  valor: { fontSize: 15, fontWeight: '700', color: COLORES.texto },
  separador: { height: 1, backgroundColor: COLORES.borde, marginVertical: 10 },
  pista: {
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORES.borde,
    overflow: 'hidden',
    marginTop: 8,
  },
  relleno: { height: '100%', borderRadius: 6 },
  porcentaje: { marginTop: 6, fontSize: 13, color: COLORES.textoSuave },
  excedido: { marginTop: 4, fontSize: 14, fontWeight: '700', color: COLORES.rojo },
});
