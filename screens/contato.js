import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Linking,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/header';
const Contato = () => {//construtor
  const handleEmailPress = () => {
    Linking.openURL('mailto:info.mercedes@stichd.com');//função pra abrir email
    
  };
   const socialPress = ({id}) => {
        switch (id){
          case '1':
            Linking.openURL('https://www.facebook.com/?locale=pt_BR');
            break;
          case '2':
             Linking.openURL('https://www.instagram.com/');
             break;
          case '3':
             Linking.openURL('https://x.com/?lang=pt');
             break;  
        }
   };

  return (
    <View style={styles.container}>
      <Header logo={require('../assets/images/meclogo1.jpg')} />

      <View style={styles.content}>
        <Text style={styles.title}>Entre em Contato</Text>
        <TouchableOpacity style={styles.contactItem} onPress={handleEmailPress}>
          <Ionicons name="mail" size={24} color="#111" />
          <Text style={styles.contactText}>info.mercedes@stichd.com</Text>
        </TouchableOpacity>

        <View style={styles.socialMedia}>
          <TouchableOpacity id='1' onPress={() => socialPress({id:'1'})}>
            <Ionicons name="logo-facebook" size={32} color="#111" />
            
          </TouchableOpacity>
          <TouchableOpacity id='2' onPress={() => socialPress({id:'2'})}>
            <Ionicons  name="logo-instagram" size={32} color="#111" />
            
          </TouchableOpacity>
          <TouchableOpacity id='3' onPress={() => socialPress({id:'3'})}>
            <Ionicons name="logo-twitter" size={32} color="#111" />
          
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EDE5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 15,
    color: 'black',
  },
  socialMedia: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 30,
  },
});

export default Contato;
