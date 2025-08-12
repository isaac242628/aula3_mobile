import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/navegador';

export default function App() {

  return (//renderiza a tela(SE FOSSE UMA UNICA TELA)
    <NavigationContainer>
    
      <AppNavigator /> 
     
    </NavigationContainer>
  );
}