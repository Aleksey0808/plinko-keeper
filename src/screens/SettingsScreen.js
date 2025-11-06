import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import { useFont } from '../context/FontContext';

const SettingsScreen = ({ navigation }) => {
  const fonts = useFont();

  const handlePrivacyPolicy = () => {
      Linking.openURL('https://cashline.icu/ballobserver-policy'); 
    };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title="Settings" />
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={{marginTop: 40,}} onPress={handlePrivacyPolicy}>
         <Image source={require('../../assets/policy.png')} />
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    padding: 20 
  },
  container: { 
    flex: 1 ,
    alignItems: 'center',
  },
});

export default SettingsScreen;