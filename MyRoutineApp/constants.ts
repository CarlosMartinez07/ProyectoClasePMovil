import { Categoria, Gasto, OpcionFiltro } from './types';

export const SIMBOLO_MONEDA = 'L';

export const PRESUPUESTO_INICIAL = 1500;
export const PRESUPUESTO_MINIMO = 500;
export const PRESUPUESTO_MAXIMO = 5000;
export const PASO_PRESUPUESTO = 100;

export const MS_CARGA = 1500;
export const MS_AVISO = 5000;

// El orden de este arreglo es el orden de los filtros (sirve para desempatar).
export const CATEGORIAS: Categoria[] = ['comida', 'transporte', 'ocio', 'estudio'];

export const ETIQUETAS_CATEGORIA: Record<Categoria, string> = {
  comida: 'Comida',
  transporte: 'Transporte',
  ocio: 'Ocio',
  estudio: 'Estudio',
};

export const COLORES_CATEGORIA: Record<Categoria, string> = {
  comida: '#d97706',
  transporte: '#2563eb',
  ocio: '#9333ea',
  estudio: '#0d9488',
};

// Las opciones de filtro se generan con map a partir de CATEGORIAS.
export const OPCIONES_FILTRO: OpcionFiltro[] = [
  { valor: 'todas', etiqueta: 'Todas' },
  ...CATEGORIAS.map(
    (categoria): OpcionFiltro => ({
      valor: categoria,
      etiqueta: ETIQUETAS_CATEGORIA[categoria],
    })
  ),
];

export const COLORES = {
  fondo: '#f3f4f6',
  tarjeta: '#ffffff',
  texto: '#111827',
  textoSuave: '#6b7280',
  borde: '#e5e7eb',
  primario: '#4338ca',
  peligro: '#dc2626',
  verde: '#16a34a',
  amarillo: '#eab308',
  rojo: '#dc2626',
};

export const GASTOS_INICIALES: Gasto[] = [
  { id: 1, descripcion: 'Almuerzo en cafetería', categoria: 'comida', monto: 120, pagado: true },
  { id: 2, descripcion: 'Bus de la semana', categoria: 'transporte', monto: 150, pagado: true },
  { id: 3, descripcion: 'Impresión de proyecto', categoria: 'estudio', monto: 85, pagado: false },
  { id: 4, descripcion: 'Cine con amigos', categoria: 'ocio', monto: 180, pagado: false },
  { id: 5, descripcion: 'Libro de cálculo', categoria: 'estudio', monto: 450, pagado: false },
  { id: 6, descripcion: 'Taxi de regreso', categoria: 'transporte', monto: 90, pagado: true },
  { id: 7, descripcion: 'Cena', categoria: 'comida', monto: 140, pagado: false },
  { id: 8, descripcion: 'Suscripción de música', categoria: 'ocio', monto: 99, pagado: true },
];

// El próximo id libre. Es un contador aparte: usar "el id más alto + 1"
// repetiría ids si se elimina el último gasto.
export const SIGUIENTE_ID_INICIAL = 9;
