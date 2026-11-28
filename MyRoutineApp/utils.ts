import { Categoria, FiltroCategoria, Gasto } from './types';
import { SIMBOLO_MONEDA } from './constants';

export const formatearMonto = (monto: number): string =>
  `${SIMBOLO_MONEDA} ${monto.toFixed(2)}`;

// Evita errores de coma flotante (0.1 + 0.2) al sumar.
export const redondear = (valor: number): number => Math.round(valor * 100) / 100;

export const sumarMontos = (lista: Gasto[]): number =>
  redondear(lista.reduce((total, gasto) => total + gasto.monto, 0));

const normalizar = (texto: string): string => texto.trim().toLowerCase();

export const existeDuplicado = (
  lista: Gasto[],
  descripcion: string,
  categoria: Categoria
): boolean =>
  lista.some(
    (gasto) =>
      gasto.categoria === categoria &&
      normalizar(gasto.descripcion) === normalizar(descripcion)
  );

export const validarDescripcion = (
  descripcion: string,
  categoria: Categoria,
  gastos: Gasto[]
): string | null => {
  if (descripcion.trim().length < 3) {
    return 'La descripción debe tener al menos 3 caracteres';
  }
  if (existeDuplicado(gastos, descripcion, categoria)) {
    return 'Ya existe un gasto con esa descripción en esta categoría';
  }
  return null;
};

export const validarMonto = (texto: string): string | null => {
  const limpio = texto.trim();
  if (limpio === '') {
    return 'Ingrese el monto';
  }
  // Solo dígitos con un punto decimal opcional: rechaza "abc", "1e3", "0x10", "-5".
  if (!/^(\d+|\d*\.\d+)$/.test(limpio)) {
    return 'El monto debe ser un número (ejemplo: 25.50)';
  }
  if (/\.\d{3,}$/.test(limpio)) {
    return 'El monto admite máximo dos decimales';
  }
  if (Number(limpio) <= 0) {
    return 'El monto debe ser mayor que 0';
  }
  return null;
};

// Solo se llama después de que validarMonto devolvió null.
export const convertirMonto = (texto: string): number => redondear(Number(texto.trim()));

export const mensajeListaVacia = (
  filtro: FiltroCategoria,
  soloPendientes: boolean
): string => {
  if (filtro !== 'todas' && soloPendientes) return `No hay gastos de ${filtro} pendientes`;
  if (filtro !== 'todas') return `No hay gastos de ${filtro}`;
  if (soloPendientes) return 'No hay gastos pendientes';
  return 'No hay gastos registrados';
};
