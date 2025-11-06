import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import * as Progress from 'react-native-progress';
import { useFont } from '../context/FontContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const { reminders, glass, setGlass, waters, addWater, updateWater } = useGame()
  const [progress, setProgress] = useState(0);
  const [glassImage, setGlassImage] = useState(require('../../assets/home/glass1.png'));

  console.log('reminders', reminders)

  const TOTAL_WATER = 3000;
  // const GLASS = 250;

  useEffect(() => {
    const todayRecords = waters.filter(item => isToday(item.createdAt));
    const totalToday = todayRecords.reduce((sum, r) => sum + r.water, 0);
    setProgress(totalToday / TOTAL_WATER);
    if (progress === 0.5) {
      setGlassImage(require('../../assets/home/glass2.png'))
    } else if (progress >= 0.5) {
      setGlassImage(require('../../assets/home/glass3.png'))
    } else {
      setGlassImage(require('../../assets/home/glass1.png'))
    }
    
  }, [waters]);

  const isToday = (isoDate) => {
    const date = new Date(isoDate);
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const todayRecords = waters.filter(item => isToday(item.createdAt));
  // console.log('todayRecords', todayRecords[0])

  const handleWater = () => {
    const todayRecords = waters.filter(item => isToday(item.createdAt));
    const todayRecord = todayRecords[0];

    let currentWater = 0;
    if (todayRecord) {
      currentWater = todayRecord.water;
      updateWater(todayRecord.id, { water: currentWater + glass });
    } else {
      addWater({ water: glass });
      currentWater = 0;
    }

    setProgress((currentWater + glass) / TOTAL_WATER);
  };

const getLast7Days = () => {
  const days = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dayName = dayNames[date.getDay()];
    const isoDate = date.toISOString().split('T')[0];

    const dayTotal = waters
      .filter(w => {
        const wDate = new Date(w.createdAt).toISOString().split('T')[0];
        return wDate === isoDate;
      })
      .reduce((sum, w) => sum + w.water, 0);

    const percent = Math.min(dayTotal / TOTAL_WATER, 1);
    days.push({ name: dayName, percent, isToday: i === 0 });
  }
  return days;
};

const weekData = getLast7Days();

  return (
    <ImageBackground
      style={styles.background}
      source={require('../../assets/background.png')}
    >
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.weekContainer}>
          {weekData.map((day, i) => (
            <View key={i} style={styles.dayItem}>
              <Text style={[styles.dayText, day.isToday && styles.dayTextToday]}>
                {day.name}
              </Text>
              <Progress.Circle
                size={50}
                progress={day.percent}
                color={day.isToday ? '#615AC1' : '#9D95E0'}
                unfilledColor="#E5E1FF"
                borderWidth={0}
                thickness={6}
                showsText={true}
                formatText={() => `${Math.round(day.percent * 100)}%`}
                textStyle={styles.circleText}
              />
            </View>
          ))}
        </View>
        <View style={styles.wrapperText}>
          <Text style={[styles.title, {fontFamily: fonts.regular}]}>Today</Text>
          <Text style={[styles.title, {fontSize: 25, fontFamily: fonts.regular}]}>{todayRecords[0]?.water}/{TOTAL_WATER} ml</Text>
        </View>
        <View style={styles.progressContainer}>
          <Image style={{position: 'absolute'}} source={require('../../assets/home/water.png')} />
        <Progress.Circle
          size={190}                
          progress={progress}       
          color="#615AC1"              
          unfilledColor="#D0CDFF"  
          borderWidth={0}          
          thickness={22}            
          showsText={false}            
        />
      </View>
      <View style={styles.wrapperButton}>
        <TouchableOpacity 
          disabled={progress > 1}
          onPress={() => {
          handleWater();
          }}>
          <Image source={glassImage} />
        </TouchableOpacity>
        <TouchableOpacity 
        style={styles.glassMl}
          onPress={() => {
            if (glass === 250) {
              setGlass(500)
            } else {
              setGlass(250)
            }
          }}>
          <Text style={[styles.stepText, {fontFamily: fonts.regular}]}>{glass} ml</Text>
          <Image source={require('../../assets/home/edit.png')} />
        </TouchableOpacity>
      </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    
  },
  safeContainer: { 
    flex: 1, 
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapperText: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    color: '#FFFFFF',
  },
  progressContainer: { 
    backgroundColor: '#fff',
    padding: 40,
    borderRadius: '100%',
    justifyContent: 'center',
    alignItems: 'center', 
    marginTop: 10,
    marginBottom: 20, 
  },
  wrapperButton: {
    alignItems: 'center',
    gap: 10,
  },
  glassMl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  glassText: {
    color: '#1241A2',
    textAlign: 'center',
    fontSize: 18,
  },
  weekContainer: {
  flexDirection: 'row',
  // justifyContent: 'space-between',
  width: '100%',
  paddingHorizontal: 10,
  marginBottom: 20,
  gap: 2,
},
dayItem: {
  alignItems: 'center',
  gap: 8,
  // marginHorizontal: 4
},
dayText: {
  color: '#FFFFFF',
  fontSize: 14,
},
dayTextToday: {
  color: '#615AC1',
  fontWeight: 'bold',
},
circleText: {
  fontSize: 10,
  color: '#FFFFFF',
  fontWeight: 'bold',
},
});

export default HomeScreen;