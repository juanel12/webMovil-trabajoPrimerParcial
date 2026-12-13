/**
 * Tipos e interfaces para el registro de personas en la aplicación.
 * Define la estructura de cada fila almacenada en la lista y sus categorías.
 */

/** Opciones válidas para el campo Estado Civil */
export type EstadoCivil =
  | 'Soltero/a'
  | 'Casado/a'
  | 'Divorciado/a'
  | 'Viudo/a'
  | 'Unión libre';

/** Clasificación del grupo etario según la edad ingresada */
export type GrupoEdad = 'Menor de edad' | 'Mayor de edad' | 'Tercera edad';

/** Modelo principal de un registro en la lista */
export interface Persona {
  id: string;
  nombres: string;
  edad: number;
  celular: string;
  estado: EstadoCivil;
  email: string;
  grupoEdad: GrupoEdad;
}

/** Estructura de errores de validación por campo del formulario */
export interface ErroresFormulario {
  nombres?: string;
  edad?: string;
  celular?: string;
  estado?: string;
  email?: string;
}

/** Lista constante de estados civiles disponibles en el selector */
export const ESTADOS_CIVILES: EstadoCivil[] = [
  'Soltero/a',
  'Casado/a',
  'Divorciado/a',
  'Viudo/a',
  'Unión libre',
];
