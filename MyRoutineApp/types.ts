// Solo existen estas cuatro categorías: TypeScript rechaza cualquier otra.
export type Categoria = 'comida' | 'transporte' | 'ocio' | 'estudio';

// El filtro activo puede ser una categoría o "todas".
export type FiltroCategoria = Categoria | 'todas';

export type Gasto = {
  id: number; // identificador único (NO es la posición en la lista)
  descripcion: string;
  categoria: Categoria;
  monto: number; // siempre número, nunca texto
  pagado: boolean; // true = pagado, false = pendiente
};

// Lo que se necesita para poder deshacer una eliminación.
// Se guarda el id del gasto que estaba justo antes (null si era el primero)
// para reinsertarlo en el mismo lugar aunque la lista haya cambiado.
export type GastoEliminado = {
  gasto: Gasto;
  idAnterior: number | null;
};

export type OpcionFiltro = {
  valor: FiltroCategoria;
  etiqueta: string;
};

export type CategoriaMayor = {
  categoria: Categoria;
  monto: number;
};
