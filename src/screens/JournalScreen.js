import React, { useState } from 'react';
import { View, StyleSheet, Alert, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { getWeatherData } from '../services/api';

export default function JournalScreen() {
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (note.trim() === '') {
      Alert.alert('Oops!', 'Please write something before saving.');
      return;
    }

    setIsSaving(true);
    Keyboard.dismiss();

    try {
      
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is needed to attach weather data to your journal entry.');
        setIsSaving(false);
        return;
      }

      
      let loc = await Location.getCurrentPositionAsync({});
      const weatherData = await getWeatherData(loc.coords.latitude, loc.coords.longitude);

      if (!weatherData) {
        Alert.alert('Error', 'Could not fetch weather data to attach to your note.');
        setIsSaving(false);
        return;
      }

      const newEntry = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        text: note,
        weather: {
          temp: Math.round(weatherData.main.temp),
          condition: weatherData.weather[0].description,
          city: weatherData.name
        }
      };

      const existingData = await AsyncStorage.getItem('@journal_entries');
      let entriesArray = existingData ? JSON.parse(existingData) : [];
      entriesArray.unshift(newEntry);
      await AsyncStorage.setItem('@journal_entries', JSON.stringify(entriesArray));

      setNote('');
      Alert.alert('Success', 'Your journal entry has been saved!');

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong while saving your entry.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          How is your day?
        </Text>

        <TextInput
          mode="outlined"
          label="Write your thoughts..."
          value={note}
          onChangeText={setNote}
          multiline={true}
          numberOfLines={8}
          style={styles.textInput}
        />

        <Button 
          mode="contained" 
          onPress={handleSave} 
          loading={isSaving}
          disabled={isSaving}
          style={styles.saveButton}
        >
          Save Entry
        </Button>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  headerTitle: {
    marginTop: 40,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  textInput: {
    backgroundColor: 'white',
    marginBottom: 20,
  },
  saveButton: {
    paddingVertical: 5,
    borderRadius: 8,
  }
});