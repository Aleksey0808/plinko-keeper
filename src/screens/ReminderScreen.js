import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import Header from '../components/Header';
import { useGame } from '../context/GameContext';
import { bundlerModuleNameResolver } from 'typescript';
import { useFont } from '../context/FontContext';

const ReminderScreen = ({ navigation }) => {
  const fonts = useFont();
  const { addReminder, reminders } = useGame();
  // console.log('reminders', reminders)

  const [waterAmount, setWaterAmount] = useState('');

  const [hour, setHour] = useState(8);
  const [minute, setMinute] = useState(0);
  const [period, setPeriod] = useState('AM');

  const increaseHour = () => setHour((prev) => (prev % 12) + 1);
  const decreaseHour = () => setHour((prev) => (prev - 1 <= 0 ? 12 : prev - 1));
  const increaseMinute = () => setMinute((prev) => (prev + 1) % 60);
  const decreaseMinute = () => setMinute((prev) => (prev - 1 < 0 ? 59 : prev - 1));

  const onSave = () => {
    const amount = parseInt(waterAmount, 10);
    if (!amount || amount <= 0) return;

    const formattedTime = `${hour.toString().padStart(2, '0')}:${minute
      .toString()
      .padStart(2, '0')} ${period}`;

    addReminder({
      water: amount,
      time: formattedTime,
      title: `Drink ${amount} ml of water`,
    });

    navigation.navigate('HomeTab');
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} title="Reminder" />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={{ flex: 1, width: '100%', alignItems: 'center' }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={{ flex: 1, width: '100%', alignItems: 'center', paddingTop: 20 }}>
            <View style={styles.wrapper}>
              <Image style={{position: 'absolute'}} source={require('../../assets/reminder/board.png')} />
              <TextInput
                style={styles.input}
                placeholder="250 ml"
                placeholderTextColor="#1972BB"
                value={waterAmount}
                onChangeText={setWaterAmount}
                keyboardType="numeric"
                textAlign="center"
              />
            </View>
              <View style={styles.timeBox}>
                <View style={styles.selector}>
                  <TouchableOpacity onPress={increaseHour}>
                    <Icon name="chevron-up" size={24} color="#1241A2" />
                  </TouchableOpacity>
                  <Text style={styles.timeText}>{hour.toString().padStart(2, '0')}</Text>
                  <TouchableOpacity onPress={decreaseHour}>
                    <Icon name="chevron-down" size={24} color="#1241A2" />
                  </TouchableOpacity>
                </View>

                <Text style={styles.colon}>:</Text>

                <View style={styles.selector}>
                  <TouchableOpacity onPress={increaseMinute}>
                    <Icon name="chevron-up" size={24} color="#1241A2" />
                  </TouchableOpacity>
                  <Text style={styles.timeText}>{minute.toString().padStart(2, '0')}</Text>
                  <TouchableOpacity onPress={decreaseMinute}>
                    <Icon name="chevron-down" size={24} color="#1241A2" />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.periodBox}>
                <TouchableOpacity
                  style={[styles.periodButton, period === 'AM' && styles.periodButtonActive]}
                  onPress={() => setPeriod('AM')}
                >
                  <Text style={[styles.periodText, period === 'AM' && styles.periodTextActive]}>AM</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.periodButton, period === 'PM' && styles.periodButtonActive]}
                  onPress={() => setPeriod('PM')}
                >
                  <Text style={[styles.periodText, period === 'PM' && styles.periodTextActive]}>PM</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.saveButton}>
                <TouchableOpacity onPress={onSave}>
                  <Text style={[styles.buttonText, {fontFamily: fonts.regular}]}>Done</Text>
                </TouchableOpacity>
              </View>

            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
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
    flex: 1 
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    marginBottom: 80,
  },
  input: {
    color: '#1',
    fontSize: 52,
    textAlign: 'center',
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D0CDFF',
    borderRadius: 10,
    paddingHorizontal: 30,
    paddingVertical: 20,
    marginTop: 40,
    marginBottom: 20,
  },
  selector: { 
    alignItems: 'center' 
  },
  timeText: { 
    fontSize: 36, color: '#1241A2', 
    fontWeight: '600', 
    marginVertical: 8 
  },
  colon: { 
    color: '#1241A2', 
    fontSize: 36, 
    marginHorizontal: 15 
  },
  periodBox: {
    flexDirection: 'row',
    backgroundColor: '#D0CDFF',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 40,
  },
  periodButton: { 
    paddingVertical: 12, 
    paddingHorizontal: 30 
  },
  periodButtonActive: { 
    backgroundColor: '#1241A2' 
  },
  periodText: { 
    color: '#aaa', 
    fontSize: 18, 
    fontWeight: '600' 
  },
  periodTextActive: { 
    color: '#fff' 
  },
  saveButton: {
    marginTop: 'auto',
    marginBottom: 80,
    alignItems: 'center',
    backgroundColor: '#D0CDFF',
    width: 220,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
  },
  buttonText: {
    fontSize: 18,
    color: '#1241A2',
    fontWeight: '500',
  },
});

export default ReminderScreen;