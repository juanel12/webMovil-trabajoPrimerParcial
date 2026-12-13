# Actividad 1 - Registro de Personas en Lista (React Native)

## Información Académica
- **Estudiante:** Juan Nieto
- **Institución:** Instituto Superior Cordillera
- **Docente:** Franklin Ceron
- **Asignatura:** Programación Web - Móvil

## Descripción
Aplicación móvil desarrollada en **React Native (Expo + TypeScript)** que permite registrar personas en una lista con validaciones, clasificación automática de grupo etario, tabla con cabeceras y conteo total de registros.

### Funcionalidades principales
- **Formulario de registro:** Nombre y apellido, Edad, Celular, Estado civil y E-mail.
- **Validaciones:** Campos obligatorios, formato de nombre (solo letras), edad entera válida (1–120), celular de 10 dígitos numéricos, selección de estado civil y formato de correo electrónico.
- **Clasificación automática de edad:**
  - `Menor de edad` (< 18 años)
  - `Mayor de edad` (18 a 64 años)
  - `Tercera edad` (≥ 65 años)
- **Tabla de registros:** Muestra las columnas `Nombres | Edad | Celular | Estado | E-mail | Grupos Edad`.
- **Conteo de registros:** Muestra en tiempo real el total de registros almacenados en la lista.

## Ejecución
```bash
npm install
npx expo start
```
