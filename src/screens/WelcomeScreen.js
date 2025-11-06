import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      image: require('../../assets/welcome/image1.png'),
      title: 'Track your water',
      text: 'Add glasses and watch your daily progress',
    },
    {
      image: require('../../assets/welcome/image2.png'),
      title: 'Smart reminders',
      text: 'Set interval and active hours so you never forget to hydrate',
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
      <ImageBackground
        source={require('../../assets/loading.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperText}>
          <Text style={[styles.title, {fontFamily: fonts.medium}]}>{stepsData[step].title}</Text>
          <Image source={stepsData[step].image} style={styles.image} />
          <Text style={[styles.stepText, {fontFamily: fonts.regular}]}>{stepsData[step].text}</Text>
        </View>
        {/* <View style={styles.buttonWrapper}> */}
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            handleNext();
           }}>
             {step > 0 ?
            <Image source={require('../../assets/welcome/start.png')} />
            :
            <Image source={require('../../assets/welcome/next.png')} />
             }
          </TouchableOpacity>
        {/* </View> */}
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 40,
    color: '#190051',
    textAlign: 'center'
  },
  image: {

  },
  stepText: {
    color: '#190051',
    textAlign: 'center',
    fontSize: 30,
  },
  wrapperText: {
    alignItems: 'center',
    // marginHorizontal: 20,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    zIndex: 999,
    marginTop: 'auto',
    marginBottom: 40,
  },
  nextButton: {
    marginTop: 'auto',
  },
});

export default WelcomeScreen;