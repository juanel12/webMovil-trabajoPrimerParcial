/**
 * Módulo de validaciones y clasificación de edad.
 * Contiene las reglas de negocio para validar los campos del formulario
 * antes de agregar un registro a la lista.
 */

import { ErroresFormulario, EstadoCivil, GrupoEdad } from '../types/persona';

/**
 * Determina el grupo de edad al que pertenece una persona.
 * - Menor de 18 años -> "Menor de edad"
 * - Entre 18 y 64 años -> "Mayor de edad"
 * - 65 años o más -> "Tercera edad"
 */
export function clasificarGrupoEdad(edad: number): GrupoEdad {
  if (edad < 18) {
    return 'Menor de edad';
  }
  if (edad >= 65) {
    return 'Tercera edad';
  }
  return 'Mayor de edad';
}

/**
 * Valida el nombre y apellido ingresado.
 * Requiere al menos 3 caracteres y solo permite letras, espacios y tildes.
 */
export function validarNombres(nombres: string): string | undefined {
  const limpio = nombres.trim();
  if (!limpio) {
    return 'El nombre y apellido es obligatorio.';
  }
  if (limpio.length < 3) {
    return 'Debe ingresar al menos 3 caracteres.';
  }
  const regexLetras = /^[a-zA-ZÁÉÍÓÚáéíóúÑñÜü\s]+$/;
  if (!regexLetras.test(limpio)) {
    return 'Solo se permiten letras y espacios.';
  }
  return undefined;
}

/**
 * Valida que la edad sea un número entero positivo dentro de un rango realista (1 - 120).
 */
export function validarEdad(edadTexto: string): string | undefined {
  const limpio = edadTexto.trim();
  if (!limpio) {
    return 'La edad es obligatoria.';
  }
  if (!/^\d+$/.test(limpio)) {
    return 'La edad debe ser un número entero positivo.';
  }
  const edadNumero = Number(limpio);
  if (edadNumero < 1 || edadNumero > 120) {
    return 'Ingrese una edad válida entre 1 y 120 años.';
  }
  return undefined;
}

/**
 * Valida el número de celular.
 * Exige exactamente 10 dígitos numéricos.
 */
export function validarCelular(celular: string): string | undefined {
  const limpio = celular.trim();
  if (!limpio) {
    return 'El número de celular es obligatorio.';
  }
  if (!/^\d{10}$/.test(limpio)) {
    return 'El celular debe tener exactamente 10 dígitos numéricos.';
  }
  return undefined;
}

/**
 * Valida que el usuario haya seleccionado un estado civil.
 */
export function validarEstadoCivil(estado: EstadoCivil | ''): string | undefined {
  if (!estado) {
    return 'Seleccione un estado civil.';
  }
  return undefined;
}

/**
 * Valida el formato básico de un correo electrónico.
 */
export function validarEmail(email: string): string | undefined {
  const limpio = email.trim();
  if (!limpio) {
    return 'El e-mail es obligatorio.';
  }
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(limpio)) {
    return 'Ingrese un e-mail válido (ejemplo: usuario@correo.com).';
  }
  return undefined;
}

/**
 * Ejecuta todas las validaciones del formulario y devuelve un objeto con los errores encontrados.
 * Si el objeto retornado no tiene propiedades, todos los datos son válidos.
 */
export function validarFormulario(datos: {
  nombres: string;
  edad: string;
  celular: string;
  estado: EstadoCivil | '';
  email: string;
}): ErroresFormulario {
  const errores: ErroresFormulario = {};

  const errorNombres = validarNombres(datos.nombres);
  if (errorNombres) errores.nombres = errorNombres;

  const errorEdad = validarEdad(datos.edad);
  if (errorEdad) errores.edad = errorEdad;

  const errorCelular = validarCelular(datos.celular);
  if (errorCelular) errores.celular = errorCelular;

  const errorEstado = validarEstadoCivil(datos.estado);
  if (errorEstado) errores.estado = errorEstado;

  const errorEmail = validarEmail(datos.email);
  if (errorEmail) errores.email = errorEmail;

  return errores;
}
