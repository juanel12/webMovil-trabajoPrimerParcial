/**
 * Pantalla principal de la aplicación: INICIALES_Index.tsx
 * NOTA: Renombrar el prefijo "INICIALES" con las iniciales de sus nombres completos
 * (ejemplo: LFPT_Index.tsx) antes de entregar.
 *
 * Funcionalidades:
 * 1. Captura de datos: Nombre y apellido, Edad, Celular, Estado civil y E-mail.
 * 2. Validación de todos los campos y clasificación automática de edad
 *    (Menor de edad, Mayor de edad, Tercera edad).
 * 3. Visualización en tabla con cabeceras:
 *    Nombres | Edad | Celular | Estado | E-mail | Grupos Edad.
 * 4. Conteo en tiempo real del total de registros almacenados en la lista.
 */

import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ESTADOS_CIVILES,
  ErroresFormulario,
  EstadoCivil,
  GrupoEdad,
  Persona,
} from '../types/persona';
import {
  clasificarGrupoEdad,
  validarEdad,
  validarFormulario,
} from '../utils/validaciones';

export default function INICIALES_Index() {
  // Estados para los campos del formulario
  const [nombres, setNombres] = useState<string>('');
  const [edad, setEdad] = useState<string>('');
  const [celular, setCelular] = useState<string>('');
  const [estado, setEstado] = useState<EstadoCivil | ''>('');
  const [email, setEmail] = useState<string>('');

  // Estado para los errores de validación y la lista de personas registradas
  const [errores, setErrores] = useState<ErroresFormulario>({});
  const [personas, setPersonas] = useState<Persona[]>([]);

  // Vista previa en vivo del grupo de edad mientras el usuario escribe una edad válida
  const edadEsValida = !validarEdad(edad);
  const grupoEdadPreview: GrupoEdad | null = edadEsValida
    ? clasificarGrupoEdad(Number(edad.trim()))
    : null;

  /**
   * Limpia todos los campos del formulario y reinicia los mensajes de error.
   */
  const limpiarFormulario = () => {
    setNombres('');
    setEdad('');
    setCelular('');
    setEstado('');
    setEmail('');
    setErrores({});
  };

  /**
   * Valida los datos ingresados y, si son correctos, agrega un nuevo registro a la lista.
   */
  const manejarAgregar = () => {
    const erroresDetectados = validarFormulario({
      nombres,
      edad,
      celular,
      estado,
      email,
    });

    if (Object.keys(erroresDetectados).length > 0) {
      setErrores(erroresDetectados);
      Alert.alert(
        'Datos incompletos o inválidos',
        'Por favor corrija los campos marcados en rojo antes de guardar.'
      );
      return;
    }

    const edadNumerica = Number(edad.trim());
    const nuevoRegistro: Persona = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      nombres: nombres.trim(),
      edad: edadNumerica,
      celular: celular.trim(),
      estado: estado as EstadoCivil,
      email: email.trim().toLowerCase(),
      grupoEdad: clasificarGrupoEdad(edadNumerica),
    };

    // Agrega el nuevo registro al final de la lista
    setPersonas((prev) => [...prev, nuevoRegistro]);
    limpiarFormulario();
  };

  /**
   * Elimina todos los registros de la lista previa confirmación.
   */
  const manejarVaciarLista = () => {
    if (personas.length === 0) return;

    if (Platform.OS === 'web') {
      setPersonas([]);
      return;
    }

    Alert.alert(
      'Vaciar lista',
      '¿Está seguro de eliminar todos los registros de la lista?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar todo',
          style: 'destructive',
          onPress: () => setPersonas([]),
        },
      ]
    );
  };

  /**
   * Retorna el estilo de color de etiqueta según el grupo de edad.
   */
  const obtenerEstiloGrupo = (grupo: GrupoEdad) => {
    switch (grupo) {
      case 'Menor de edad':
        return styles.badgeMenor;
      case 'Tercera edad':
        return styles.badgeTercera;
      default:
        return styles.badgeMayor;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Encabezado principal */}
          <View style={styles.header}>
            <Text style={styles.titulo}>Registro de Personas</Text>
            <Text style={styles.subtitulo}>
              Actividad 1 - Almacenamiento en lista con validaciones
            </Text>
          </View>

          {/* Tarjeta del formulario */}
          <View style={styles.card}>
            <Text style={styles.seccionTitulo}>Datos Personales</Text>

            {/* Campo: Nombre y Apellido */}
            <View style={styles.campoGrupo}>
              <Text style={styles.label}>Nombre y Apellido *</Text>
              <TextInput
                style={[styles.input, errores.nombres && styles.inputError]}
                placeholder="Ej: Juan Pérez"
                value={nombres}
                onChangeText={(texto) => {
                  setNombres(texto);
                  if (errores.nombres) setErrores({ ...errores, nombres: undefined });
                }}
              />
              {errores.nombres && (
                <Text style={styles.errorTexto}>{errores.nombres}</Text>
              )}
            </View>

            {/* Campo: Edad + vista previa del grupo etario */}
            <View style={styles.campoGrupo}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Edad *</Text>
                {grupoEdadPreview && (
                  <View style={[styles.badge, obtenerEstiloGrupo(grupoEdadPreview)]}>
                    <Text style={styles.badgeTexto}>{grupoEdadPreview}</Text>
                  </View>
                )}
              </View>
              <TextInput
                style={[styles.input, errores.edad && styles.inputError]}
                placeholder="Ej: 25"
                keyboardType="numeric"
                maxLength={3}
                value={edad}
                onChangeText={(texto) => {
                  setEdad(texto);
                  if (errores.edad) setErrores({ ...errores, edad: undefined });
                }}
              />
              {errores.edad && (
                <Text style={styles.errorTexto}>{errores.edad}</Text>
              )}
            </View>

            {/* Campo: Celular */}
            <View style={styles.campoGrupo}>
              <Text style={styles.label}>Celular (10 dígitos) *</Text>
              <TextInput
                style={[styles.input, errores.celular && styles.inputError]}
                placeholder="Ej: 0991234567"
                keyboardType="phone-pad"
                maxLength={10}
                value={celular}
                onChangeText={(texto) => {
                  setCelular(texto);
                  if (errores.celular) setErrores({ ...errores, celular: undefined });
                }}
              />
              {errores.celular && (
                <Text style={styles.errorTexto}>{errores.celular}</Text>
              )}
            </View>

            {/* Campo: Estado Civil (selector de opciones) */}
            <View style={styles.campoGrupo}>
              <Text style={styles.label}>Estado Civil *</Text>
              <View style={styles.estadoContainer}>
                {ESTADOS_CIVILES.map((opcion) => {
                  const seleccionado = estado === opcion;
                  return (
                    <TouchableOpacity
                      key={opcion}
                      style={[
                        styles.estadoPill,
                        seleccionado && styles.estadoPillActivo,
                      ]}
                      onPress={() => {
                        setEstado(opcion);
                        if (errores.estado) setErrores({ ...errores, estado: undefined });
                      }}
                    >
                      <Text
                        style={[
                          styles.estadoPillTexto,
                          seleccionado && styles.estadoPillTextoActivo,
                        ]}
                      >
                        {opcion}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {errores.estado && (
                <Text style={styles.errorTexto}>{errores.estado}</Text>
              )}
            </View>

            {/* Campo: E-mail */}
            <View style={styles.campoGrupo}>
              <Text style={styles.label}>E-mail *</Text>
              <TextInput
                style={[styles.input, errores.email && styles.inputError]}
                placeholder="Ej: juan.perez@correo.com"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={(texto) => {
                  setEmail(texto);
                  if (errores.email) setErrores({ ...errores, email: undefined });
                }}
              />
              {errores.email && (
                <Text style={styles.errorTexto}>{errores.email}</Text>
              )}
            </View>

            {/* Botones de acción */}
            <View style={styles.botonesRow}>
              <TouchableOpacity
                style={styles.botonSecundario}
                onPress={limpiarFormulario}
              >
                <Text style={styles.botonSecundarioTexto}>Limpiar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.botonPrimario}
                onPress={manejarAgregar}
              >
                <Text style={styles.botonPrimarioTexto}>Agregar a la lista</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Tarjeta de resultados y tabla */}
          <View style={styles.card}>
            <View style={styles.resumenRow}>
              <View>
                <Text style={styles.seccionTitulo}>Lista de Registros</Text>
                <Text style={styles.contadorTexto}>
                  Total de registros: <Text style={styles.contadorNumero}>{personas.length}</Text>
                </Text>
              </View>
              {personas.length > 0 && (
                <TouchableOpacity
                  style={styles.botonVaciar}
                  onPress={manejarVaciarLista}
                >
                  <Text style={styles.botonVaciarTexto}>Vaciar lista</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Tabla con desplazamiento horizontal para mostrar las 6 columnas solicitadas */}
            <ScrollView horizontal showsHorizontalScrollIndicator>
              <View style={styles.tabla}>
                {/* Cabecera de columnas requerida */}
                <View style={styles.tablaHeader}>
                  <Text style={[styles.celdaHeader, styles.colNombres]}>Nombres</Text>
                  <Text style={[styles.celdaHeader, styles.colEdad]}>Edad</Text>
                  <Text style={[styles.celdaHeader, styles.colCelular]}>Celular</Text>
                  <Text style={[styles.celdaHeader, styles.colEstado]}>Estado</Text>
                  <Text style={[styles.celdaHeader, styles.colEmail]}>E-mail</Text>
                  <Text style={[styles.celdaHeader, styles.colGrupo]}>Grupos Edad</Text>
                </View>

                {/* Filas de la lista */}
                {personas.length === 0 ? (
                  <View style={styles.tablaVacia}>
                    <Text style={styles.tablaVaciaTexto}>
                      No hay registros aún. Complete el formulario para agregar uno.
                    </Text>
                  </View>
                ) : (
                  personas.map((item, index) => (
                    <View
                      key={item.id}
                      style={[
                        styles.tablaFila,
                        index % 2 === 1 && styles.tablaFilaAlterna,
                      ]}
                    >
                      <Text style={[styles.celda, styles.colNombres]}>{item.nombres}</Text>
                      <Text style={[styles.celda, styles.colEdad]}>{item.edad}</Text>
                      <Text style={[styles.celda, styles.colCelular]}>{item.celular}</Text>
                      <Text style={[styles.celda, styles.colEstado]}>{item.estado}</Text>
                      <Text style={[styles.celda, styles.colEmail]}>{item.email}</Text>
                      <View style={[styles.celdaGrupoWrapper, styles.colGrupo]}>
                        <View style={[styles.badge, obtenerEstiloGrupo(item.grupoEdad)]}>
                          <Text style={styles.badgeTexto}>{item.grupoEdad}</Text>
                        </View>
                      </View>
                    </View>
                  ))
                )}
              </View>
            </ScrollView>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitulo: {
    fontSize: 13,
    color: '#475569',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  seccionTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
  },
  campoGrupo: {
    marginBottom: 12,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  inputError: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  errorTexto: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 4,
  },
  estadoContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  estadoPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  estadoPillActivo: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  estadoPillTexto: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '500',
  },
  estadoPillTextoActivo: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  botonesRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  botonPrimario: {
    flex: 2,
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonPrimarioTexto: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  botonSecundario: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonSecundarioTexto: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '600',
  },
  resumenRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  contadorTexto: {
    fontSize: 14,
    color: '#475569',
    marginTop: -6,
  },
  contadorNumero: {
    fontWeight: '700',
    color: '#2563EB',
  },
  botonVaciar: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#FEE2E2',
  },
  botonVaciarTexto: {
    color: '#B91C1C',
    fontSize: 12,
    fontWeight: '600',
  },
  tabla: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    overflow: 'hidden',
    minWidth: 700,
  },
  tablaHeader: {
    flexDirection: 'row',
    backgroundColor: '#1E3A8A',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  celdaHeader: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  tablaFila: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  tablaFilaAlterna: {
    backgroundColor: '#F8FAFC',
  },
  celda: {
    fontSize: 13,
    color: '#1E293B',
    paddingRight: 8,
  },
  celdaGrupoWrapper: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  tablaVacia: {
    padding: 20,
    alignItems: 'center',
  },
  tablaVaciaTexto: {
    fontSize: 13,
    color: '#64748B',
    fontStyle: 'italic',
  },
  // Anchos fijos por columna para mantener alineación en la tabla horizontal
  colNombres: { width: 150 },
  colEdad: { width: 55 },
  colCelular: { width: 105 },
  colEstado: { width: 100 },
  colEmail: { width: 175 },
  colGrupo: { width: 120 },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeMenor: {
    backgroundColor: '#FEF3C7',
  },
  badgeMayor: {
    backgroundColor: '#DBEAFE',
  },
  badgeTercera: {
    backgroundColor: '#EDE9FE',
  },
  badgeTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1E293B',
  },
});
