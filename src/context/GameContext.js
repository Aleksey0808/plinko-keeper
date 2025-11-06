import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [waters, setWaters] = useState([]); 
  const [reminders, setReminders] = useState([]); 
  const [glass, setGlass] = useState(250);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedWaters = await AsyncStorage.getItem('waters');
        if (savedWaters) setWaters(JSON.parse(savedWaters));

        const savedReminders = await AsyncStorage.getItem('reminders');
        if (savedReminders) setReminders(JSON.parse(savedReminders));
      } catch (e) {
        console.log('Error loading data from AsyncStorage:', e);
        setWaters([]);
        setReminders([]);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('waters', JSON.stringify(waters));
        await AsyncStorage.setItem('reminders', JSON.stringify(reminders));
      } catch (e) {
        console.log('Error saving data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [waters, reminders]);

  const addWater = (water) => {
    const newWater = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...water,
    };
    setWaters((prev) => [...prev, newWater]);
  };

  const addReminder = (reminder) => {
    const newReminder = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...reminder,
    };
    setReminders((prev) => [...prev, newReminder]);
  };
  
  const updateWater = (id, updatedWater) => {
    setWaters((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedWater } : item
      )
    );
  };

  const deleteReminder = (id) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <GameContext.Provider
      value={{
        waters,
        reminders,
        addWater,
        addReminder,
        updateWater,
        deleteReminder,
        setGlass,
        glass
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
