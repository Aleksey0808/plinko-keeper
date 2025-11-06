
import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { navigationRef, replace } from './navigationRef';
import * as Notifications from 'expo-notifications';
import { GameProvider, useGame } from "./src/context/GameContext"; 
import { NotesProvider } from "./src/context/NotesContext"; 
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import NotesScreen from "./src/screens/NotesScreen";
import StatsScreen from "./src/screens/StatsScreen";
import ReminderScreen from "./src/screens/ReminderScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const NotificationHandler = () => {
  const { reminders } = useGame(); 

  useEffect(() => {
    const scheduleNotifications = async () => {
      await Notifications.cancelAllScheduledNotificationsAsync();

      for (const reminder of reminders) {
        const { time, title } = reminder;
        const [timePart, period] = time.split(' ');
        const [hours, minutes] = timePart.split(':').map(Number);
        let adjustedHours = period === 'PM' && hours !== 12 ? hours + 12 : hours;
        if (period === 'AM' && hours === 12) adjustedHours = 0;

        const now = new Date();
        const triggerDate = new Date();
        triggerDate.setHours(adjustedHours, minutes, 0, 0);
        if (triggerDate <= now) {
          triggerDate.setDate(now.getDate() + 1);
        }

        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Water reminder',
            body: title,
          },
          trigger: {
            date: triggerDate,
          },
        });
        console.log(`✅ The notification is scheduled for ${title} на ${time}`);
      }
    };

    if (reminders.length > 0) {
      scheduleNotifications();
    }
  }, [reminders]);

  return null; 
};

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const stats = require("./assets/tab/stats.png");
const reminder = require("./assets/tab/reminder.png");
const notes = require("./assets/tab/notes.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconTintColor = focused ? "#1241A2" : "#3471aeff";

          if (route.name === "HomeTab") {
            icon = home;
          } else if (route.name === "Notes") {
            icon = notes;
          } else if (route.name === "Stats") {
            icon = stats;
          } else if (route.name === "Reminder") {
            icon = reminder;
          } else if (route.name === "Settings") {
            icon = settings;
          }
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { tintColor: iconTintColor }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarActiveTintColor: '#1241A2',  
        tabBarInactiveTintColor: '#1241A2', 
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarLabel: 'Home' }} />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ headerShown: false, tabBarLabel: 'Stats' }} />
      <Tab.Screen name="Reminder" component={ReminderScreen} options={{ headerShown: false, tabBarLabel: 'Reminder' }} />
      <Tab.Screen name="Notes" component={NotesScreen} options={{ headerShown: false, tabBarLabel: 'Notes' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarLabel: 'Settings' }} />
    </Tab.Navigator>
  );
};

export default function App() {

useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        console.log('Notification permission not received');
      }
    })();
  }, []);

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };

    Linking.getInitialURL().then(handleDeepLink);
    const subscription = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));
    return () => subscription.remove();
  }, []);

  return (
    <FontProvider>
      <GameProvider>
    <NotesProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />  
          <Stack.Screen name="Notes" component={NotesScreen} options={{ headerShown: false }} /> 
        </Stack.Navigator>
        <NotificationHandler /> 
      </NavigationContainer>
      </NotesProvider>
    </GameProvider>
    </FontProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#f1f1f1ff", 
    position: "absolute",
    bottom: 0,
    height: 100,
    // borderTopRightRadius: 24,
    // borderTopLeftRadius: 24,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {
  },
  tabBarLabel: {
    color: "#1241A2",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
