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
import { useNote } from '../context/NotesContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const NotesScreen = ({ navigation }) => {
  const fonts = useFont();
  const { addNote, updateNote, notes, deleteNote } = useNote();
  const [addNotes, setAddNotes] = useState('');
  console.log('notes', notes)

  const cardNote = (item) => {
    const date = new Date(item.createdAt);
    const result = date.toISOString().split('T')[0]; 
    return(
      <View style={styles.wrapperCard}>
        <Text style={[styles.textCard, {fontSize: 12, fontFamily: fonts.medium}]}>{result}</Text>
        <Text style={[styles.textCard, {fontFamily: fonts.medium}]}>{item.text}</Text>
      </View>
    )
  };

  return (
    <ImageBackground
      style={styles.background}
      source={require('../../assets/background.png')}
    >
      <Header navigation={navigation} title={'Add Note'} />
      <SafeAreaView style={styles.safeContainer}>
        <TextInput
          style={styles.input}
          placeholder="Write a note..."
          value={addNotes}
          onChangeText={setAddNotes}
          multiline
          textAlignVertical='top'
        />
        <View style={styles.wrapper}>
          <Text style={[styles.text, {fontFamily: fonts.medium}]}>Pin to Today</Text>
          <TouchableOpacity 
            onPress={() => {
              addNote({ text: addNotes });
              setAddNotes('')
            }}>
            <Image source={require('../../assets/save.png')} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.text, {fontFamily: fonts.medium}]}>Recent</Text>
        <FlatList 
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => cardNote(item)} 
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
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  input: {
    height: 90,
    borderRadius: 10,
    backgroundColor: '#D0CDFF',
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    borderColor: '#d6da09',
    borderWidth: 1,
  },
  text: { 
    color: '#fff',
    fontSize: 18,
  },  
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardList: {
    flex: 1,
     width: '100%',
     marginTop: 20,
  },
  cardListContent: {
    paddingBottom: 80,
    gap: 10
  },
  wrapperCard: {
    backgroundColor: '#D0CDFF',
    padding: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#fff',
    gap: 10,
  },
  textCard: {
    color: '#1241A2',
    fontSize: 18
  },
});

export default NotesScreen;