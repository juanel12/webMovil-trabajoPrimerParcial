/**
 * Punto de entrada principal de la aplicación React Native (Expo).
 * Renderiza la pantalla principal INICIALES_Index.
 */

import { StatusBar } from 'expo-status-bar';
import INICIALES_Index from './src/screens/INICIALES_Index';

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <INICIALES_Index />
    </>
  );
}
