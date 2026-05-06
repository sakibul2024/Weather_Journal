import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Import all our screens
import HomeScreen from './src/screens/HomeScreen';
import JournalScreen from './src/screens/JournalScreen';
import HistoryScreen from './src/screens/HistoryScreen';

// Create the Tab Navigator object
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ color, size }) => {
                let iconName;

                if (route.name === 'Home') {
                  iconName = 'weather-partly-cloudy';
                } else if (route.name === 'Journal') {
                  iconName = 'book-edit';
                } else if (route.name === 'History') {
                  iconName = 'history';
                }

                return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
              },
              tabBarActiveTintColor: '#6200ee',
              tabBarInactiveTintColor: 'gray',
              headerShown: false,
            })}
          >
          
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Journal" component={JournalScreen} />
            <Tab.Screen name="History" component={HistoryScreen} />
          </Tab.Navigator>

        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}