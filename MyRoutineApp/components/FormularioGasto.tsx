import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { CATEGORIAS, COLORES, ETIQUETAS_CATEGORIA } from '../constants';
import { Categoria, Gasto } from '../types';
import { convertirMonto, validarDescripcion, validarMonto } from '../utils';

type Props = {
  gastos: Gasto[]; // para detectar duplicados
  onAgregar: (descripcion: string, monto: number, categoria: Categoria) => void;
};

export default function FormularioGasto({ gastos, onAgregar }: Props) {
  const [descripcion, setDescripcion] = useState<string>('');
  const [montoTexto, setMontoTexto] = useState<string>('');
  const [categoria, setCategoria] = useState<Categoria>('comida');
  // "Tocado" = el usuario ya escribió en el campo; solo entonces se muestra su error.
  const [descripcionTocada, setDescripcionTocada] = useState<boolean>(false);
  const [montoTocado, setMontoTocado] = useState<boolean>(false);

  // Los errores se calculan, no se guardan en el estado.
  const errorDescripcion = useMemo(
    () => validarDescripcion(descripcion, categoria, gastos),
    [descripcion, categoria, gastos]
  );
  const errorMonto = useMemo(() => validarMonto(montoTexto), [montoTexto]);

  const hayErrores = errorDescripcion !== null || errorMonto !== null;

  const manejarAgregar = () => {
    if (hayErrores) return;
    onAgregar(descripcion.trim(), convertirMonto(montoTexto), categoria);
    setDescripcion('');
    setMontoTexto('');
    setCategoria('comida');
    setDescripcionTocada(false);
    setMontoTocado(false);
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Agregar gasto</Text>

      <Text style={styles.etiqueta}>Descripción</Text>
      <TextInput
        style={[styles.input, descripcionTocada && errorDescripcion !== null && styles.inputError]}
        value={descripcion}
        onChangeText={(texto) => {
          setDescripcion(texto);
          setDescripcionTocada(true);
        }}
        placeholder="Ej. Almuerzo"
      />
      {descripcionTocada && errorDescripcion !== null && (
        <Text style={styles.error}>{errorDescripcion}</Text>
      )}

      <Text style={styles.etiqueta}>Monto</Text>
      <TextInput
        style={[styles.input, montoTocado && errorMonto !== null && styles.inputError]}
        value={montoTexto}
        onChangeText={(texto) => {
          setMontoTexto(texto);
          setMontoTocado(true);
        }}
        placeholder="0.00"
        keyboardType="decimal-pad"
      />
      {montoTocado && errorMonto !== null && <Text style={styles.error}>{errorMonto}</Text>}

      <Text style={styles.etiqueta}>Categoría</Text>
      <View style={styles.categorias}>
        {CATEGORIAS.map((opcion) => {
          const activa = opcion === categoria;
          return (
            <Pressable
              key={opcion}
              style={[styles.opcion, activa && styles.opcionActiva]}
              onPress={() => setCategoria(opcion)}
            >
              <Text style={[styles.textoOpcion, activa && styles.textoOpcionActiva]}>
                {ETIQUETAS_CATEGORIA[opcion]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        style={[styles.boton, hayErrores && styles.botonInhabilitado]}
        disabled={hayErrores}
        onPress={manejarAgregar}
      >
        <Text style={styles.textoBoton}>Agregar gasto</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginTop: 24,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.tarjeta,
  },
  titulo: { fontSize: 18, fontWeight: '700', color: COLORES.texto },
  etiqueta: { marginTop: 12, marginBottom: 4, fontSize: 13, color: COLORES.textoSuave },
  input: {
    borderWidth: 1,
    borderColor: COLORES.borde,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORES.texto,
  },
  inputError: { borderColor: COLORES.peligro },
  error: { marginTop: 4, fontSize: 13, color: COLORES.peligro },
  categorias: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcion: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORES.borde,
  },
  opcionActiva: { backgroundColor: COLORES.primario, borderColor: COLORES.primario },
  textoOpcion: { fontSize: 14, color: COLORES.texto },
  textoOpcionActiva: { color: '#ffffff', fontWeight: '700' },
  boton: {
    marginTop: 18,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: COLORES.primario,
  },
  botonInhabilitado: { opacity: 0.35 },
  textoBoton: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});
