
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
// import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  // async function updatetext() {
  //   const res = await Updates.checkForUpdateAsync();
  //   if (res.isAvailable) {
  //     await Updates.fetchUpdateAsync();
  //     await Updates.reloadAsync();
  //   }
  // }

  // useEffect(() => {
  //   updatetext();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
        <ImageBackground
          style={styles.backgroundImg}
          source={require('../../assets/loading.png')}
        >
            <View style={styles.progressContainer}>
              <Progress.Bar
                progress={progress}
                width={140}
                height={10}
                color="#470477"
                unfilledColor="#c2aa09ff"
                borderWidth={1}
                borderColor="#fff"
                borderRadius={10}
                animated={true}
              />
            </View>
          </ImageBackground>
    );
  };
  
  export default PreviewScreen;
  
  const styles = StyleSheet.create({
    backgroundImg: { 
      flex: 1, 
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    progressContainer: { 
      alignItems: 'center', 
      marginBottom: 80, 
      marginRight: 20 
    },
  });
  