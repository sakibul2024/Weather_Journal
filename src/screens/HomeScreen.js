import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Keyboard } from 'react-native';
import { Text, ActivityIndicator, Button, Surface, Searchbar } from 'react-native-paper';
import * as Location from 'expo-location';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getWeatherData, getWeatherByCity } from '../services/api';

export default function HomeScreen() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  
  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'Clear':
        return { name: 'weather-sunny', color: '#FFB300' }; 
      case 'Clouds':
        return { name: 'weather-cloudy', color: '#90A4AE' }; 
      case 'Rain':
      case 'Drizzle':
        return { name: 'weather-pouring', color: '#29B6F6' }; 
      case 'Thunderstorm':
        return { name: 'weather-lightning', color: '#5E35B1' }; 
      case 'Snow':
        return { name: 'weather-snowy', color: '#81D4FA' }; 
      default:
        return { name: 'weather-partly-cloudy', color: '#90A4AE' }; 
    }
  };

  const loadLocalWeather = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied.');
        setLoading(false);
        return;
      }
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
      const weatherData = await getWeatherData(loc.coords.latitude, loc.coords.longitude);
      
      if (weatherData) {
        setWeather(weatherData);
      }
    } catch (error) {
      setErrorMsg('Could not fetch your local weather.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchQuery.trim() === '') return;
    
    Keyboard.dismiss();
    setLoading(true);
    setErrorMsg(null);

    try {
      const weatherData = await getWeatherByCity(searchQuery);
      setWeather(weatherData);
      setSearchQuery('');
    } catch (error) {
      setErrorMsg("We couldn't find that city. Please check the spelling.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLocalWeather();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator animating={true} size="large" />
        <Text style={{ marginTop: 16 }}>Loading weather...</Text>
      </View>
    );
  }

  
  let iconData = null;
  if (weather) {
   
    iconData = getWeatherIcon(weather.weather[0].main); 
  }

  return (
    <Surface style={styles.container} elevation={0}>
      
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search for a city..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          onSubmitEditing={handleSearch}
          style={styles.searchBar}
        />
      </View>

      {errorMsg ? (
        <View style={styles.center}>
          <Text style={{ color: 'red', marginBottom: 16 }}>{errorMsg}</Text>
          <Button mode="contained" onPress={loadLocalWeather}>
            Back to Local Weather
          </Button>
        </View>
      ) : (
        weather && (
          <View style={styles.weatherBox}>
            
            {iconData && (
              <MaterialCommunityIcons 
                name={iconData.name} 
                size={120} 
                color={iconData.color} 
                style={styles.weatherIcon}
              />
            )}

            <Text variant="displayLarge" style={styles.tempText}>
              {Math.round(weather.main.temp)}°
            </Text>
            <Text variant="headlineMedium" style={styles.cityText}>
              {weather.name}
            </Text>
            <Text variant="titleMedium" style={styles.conditionText}>
              {weather.weather[0].description}
            </Text>
            
            <Button 
              mode="contained-tonal" 
              icon="crosshairs-gps" 
              onPress={loadLocalWeather} 
              style={styles.refreshButton}
            >
              My Location
            </Button>
          </View>
        )
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    marginTop: 40,
    marginBottom: 10,
    width: '100%',
  },
  searchBar: {
    backgroundColor: 'white',
  },
  weatherBox: {
    flex: 1,
    alignItems: 'center',
    marginTop: 20,
  },
  weatherIcon: {
    marginBottom: -10,  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  tempText: {
    fontWeight: 'bold',
    fontSize: 90, 
    lineHeight: 100,
  },
  cityText: {
    marginTop: 10,
    fontWeight: '600',
  },
  conditionText: {
    textTransform: 'capitalize',
    marginTop: 5,
    opacity: 0.7,
  },
  refreshButton: {
    marginTop: 40,
    borderRadius: 8,
  }
});