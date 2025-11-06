
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ navigation, title }) => {
  const fonts = useFont();

  return (
    <View style={styles.container}>
      <TouchableOpacity  
        onPress={() => {
          navigation.goBack();
        }}>
          <Image source={require('../../assets/back.png')} />
      </TouchableOpacity>
        <Text style={[styles.title, {fontFamily: fonts.medium}]}>{title}</Text>
      <TouchableOpacity 
        style={{padding: 10}}
        disabled={true} 
        >
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // width: '80%',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginTop: 40,
    marginBottom: -60,
    zIndex: 999
  },
  title: {
    fontSize: 30,
    color: '#FFFFFF',
  },
});

export default Header;
