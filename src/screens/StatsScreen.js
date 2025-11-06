import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import { BarChart } from 'react-native-gifted-charts';

const { width } = Dimensions.get('window');

const StatsScreen = ({ navigation }) => {
  const fonts = useFont();
  const { waters } = useGame();
  console.log('waters', waters)

  const getWeekData = () => {
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const today = new Date();
    const result = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dayLabel = dayNames[date.getDay()];
      const isoDate = date.toISOString().split('T')[0];

      const dayTotal = waters
        .filter(w => new Date(w.createdAt).toISOString().split('T')[0] === isoDate)
        .reduce((sum, w) => sum + w.water, 0);

      result.push({
        label: dayLabel,
        value: dayTotal,
        frontColor: '#5E3BFF',
      });
    }
    return result;
  };

  const data = getWeekData();

  const cardWater = (item) => {
    const date = new Date(item.createdAt);
    const result = date.toISOString().split('T')[0]; 
    return(
      <View style={styles.wrapperCard}>
        <Text style={[styles.textCard, {fontSize: 12, fontFamily: fonts.medium}]}>{result}</Text>
        <Text style={[styles.textCard, {fontFamily: fonts.medium}]}>{item.water} ml</Text>
      </View>
    )
  };

  return (
    <ImageBackground
      style={styles.background}
      source={require('../../assets/background.png')}
    >
      <Header navigation={navigation} title={'Stats'} />
      <SafeAreaView style={styles.safeContainer}>
        <BarChart
          data={data}
          barWidth={30}
          spacing={15}
          hideRules
          hideYAxisText
          yAxisThickness={0}
          xAxisThickness={0}
          noOfSections={4}
          maxValue={3000}
          barBorderRadius={6}
          yAxisTextStyle={{ color: '#fff' }}
          xAxisLabelTextStyle={{ color: '#fff', fontSize: 14 }}
          renderTooltip={(item) => (
            <View
              style={{
                backgroundColor: '#5E3BFF',
                paddingHorizontal: 6,
                paddingVertical: 4,
                borderRadius: 4,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 12 }}>{item.value} ml</Text>
            </View>
          )}
        />
        
        <View style={styles.wrapperList}>
          <Text style={[styles.text, {fontFamily: fonts.medium}]}>History</Text>
        <FlatList 
          data={waters}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => cardWater(item)} 
          style={styles.cardList} 
          contentContainerStyle={styles.cardListContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { fontFamily: fonts.medium }]}>
                No notes yet. Start writing!
              </Text>
            </View>
          }
        />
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
    // justifyContent: 'center',
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  wrapperList: {
    flex: 1,
    width: '100%',
    marginTop: 40,
    backgroundColor: '#B0ADF2',
    borderRadius: 20,
    padding: 10,
  },
  cardList: {
    flex: 1,
    width: '100%',
    backgroundColor: '#B0ADF2',
    borderRadius: 20,
    // padding: 10,
  },
  cardListContent: {
    paddingBottom: 80,
    gap: 10,
    paddingTop: 10,
  },
  wrapperCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#3291D9',
    gap: 10,
  },
  textCard: {
    color: '#fff',
    fontSize: 16
  },
  text: { 
    color: '#1241A2',
    fontSize: 18,
  },
});

export default StatsScreen;