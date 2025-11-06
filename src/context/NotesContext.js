import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]); 

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedNotes = await AsyncStorage.getItem('notes');
        if (savedNotes) setNotes(JSON.parse(savedNotes));
      } catch (e) {
        console.log('Error loading data from AsyncStorage:', e);
        setNotes([]);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('notes', JSON.stringify(notes));
      } catch (e) {
        console.log('Error saving data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [notes]);

  const addNote = (note) => {
    const newNote = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...note,
    };
    setNotes((prev) => [...prev, newNote]);
  };
  
  const updateNote = (id, updatedNote) => {
    setNotes((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedNote } : item
      )
    );
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        addNote,
        updateNote,
        deleteNote
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};

export const useNote = () => useContext(NotesContext);
