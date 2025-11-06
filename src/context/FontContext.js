import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, Alef_400Regular, Alef_700Bold, Alef_900Bold } from '@expo-google-fonts/alef'; 

const FontContext = createContext();

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    Alef_400Regular,
    Alef_700Bold,
    // Alef_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'Alef_400Regular', 
        medium: 'Alef_700Bold', 
        bold: 'Alef_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
