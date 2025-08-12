import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Header from '../components/header.js'; 

const Homescreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Header logo={require('../assets/images/meclogo1.jpg')} />

      <Image
        source={require('../assets/images/mercedesbanner.png')}
        style={styles.banner}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo</Text>
        <Text style={styles.text}>
          Descubra a excelência e qualidade que oferecemos.
        </Text>
        <Text style={styles.subtitle}>O que esperar?</Text>
        <Text style={styles.text}>
          Somos a Mercedes-Benz, uma marca que, há mais de 130 anos, define os padrões de excelência no mundo automotivo. Com um legado de inovação, qualidade e desempenho, somos apaixonados por criar veículos que não apenas atendem às expectativas de nossos clientes, mas as superam.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EDE5',
  },
  banner: {
    width: '100%',
    height: 290,
    marginTop: 10,
  },
  content: {
    padding: 20,
  },
  title: {
    alignSelf: 'center',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle:{
    alignSelf:'center',
   fontSize:20,
   fontWeight: 700,
  },
  text: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: 'Roboto',
    textAlign: 'justify',
    padding:10,
  },
});

export default Homescreen;
