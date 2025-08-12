import React from 'react';
import { View, Image, StyleSheet, SafeAreaView } from 'react-native';

const Header = ({ logo }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        {/* Container do cabeçalho */}
        <Image source={logo} style={styles.logo} resizeMode="contain" />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 50,
    backgroundColor: 'black',
    flex: 1,
    justifyContent: 'center',
    paddingTop: 45,
    alignItems: 'center',
    paddingBottom: 30,
    borderRadius: 15,
    borderWidth: 5,
    borderColor: 'black',
    
  },
  logo: {
    paddingTop: 50,
    width: '100%', 
    height: '100%',
    flex: 1, 
    borderRadius: 50,
    borderWidth: 5,
    borderColor: 'black',
  },
  safeArea: {
    backgroundColor: 'black',
  },
});

export default Header;
