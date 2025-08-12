import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/homescreen';
//import Sobre from '../screens/Sobre';
//import Produtos from '../screens/produtos';
import Contato from '../screens/contato';

const Tab = createBottomTabNavigator();//construtoor vazio(classe)
const AppNavigator = () => {//define que tab é um menu e que appnavigator faz parte de Tab
return(
  <Tab.Navigator //define os itens do menu(herda de appnavigator)
    screenOptions={({route}) =>({//atributo usado pelo navigator(do createBottomTabNavigator)
      tabBarIcon:({focused, color, size}) =>{let iconName;
       if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';//nome do icon na biblioteca
           } //else if (route.name === 'Sobre') {
            //iconName = focused ? 'information-circle' : 'information-circle-outline';
          //} else if (route.name === 'Produtos') {
            //iconName = focused ? 'bag' : 'bag-outline';
          //} else if (route.name === 'Gallery') {
            //iconName = focused ? 'images' : 'images-outline';
          //} 
          else if (route.name === 'Contato') {
            iconName = focused ? 'mail' : 'mail-outline';
          }

       return <Ionicons name={iconName} size={size} color={color} />; //return pra mostrar as informações do tab.navigator
       },tabBarActiveTintColor: 'black',
       //a virgula mostra que ainda faz parte do primeiro return
        tabBarInactiveTintColor: 'gray', 
        headerShown: false,
      })}
      > 
      
      <Tab.Screen name="Home" component={HomeScreen} />
  
     </Tab.Navigator>
);
};
export default AppNavigator;
