import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function HistoryScreen() {
  const [entries, setEntries] = useState([]);


  const loadEntries = async () => {
    try {
      const savedData = await AsyncStorage.getItem('@journal_entries');
      if (savedData !== null) {
        setEntries(JSON.parse(savedData)); 
      }
    } catch (error) {
      console.error("Error loading entries:", error);
    }
  };


  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  
  const renderItem = ({ item }) => (
    <Card style={styles.card} mode="elevated">
      <Card.Content>

        <View style={styles.cardHeader}>
          <Text variant="titleMedium" style={styles.dateText}>
            {item.date}
          </Text>
          <Text variant="bodyMedium" style={styles.weatherText}>
            {item.weather.temp}° • {item.weather.city}
          </Text>
        </View>

        
        <Text variant="bodyLarge" style={styles.noteText}>
          {item.text}
        </Text>

        
        <Text variant="labelSmall" style={styles.conditionText}>
          Weather: {item.weather.condition}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.headerTitle}>
        Your Journal
      </Text>

      
      {entries.length === 0 ? (
        <Text style={styles.emptyText}>No entries yet. Go write something!</Text>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  headerTitle: {
    marginTop: 40,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  card: {
    marginBottom: 15,
    backgroundColor: 'white',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 5,
  },
  dateText: {
    fontWeight: 'bold',
    color: '#6200ee',
  },
  weatherText: {
    color: '#666',
    fontWeight: '600',
  },
  noteText: {
    marginBottom: 15,
    lineHeight: 22,
  },
  conditionText: {
    color: '#999',
    textTransform: 'capitalize',
    fontStyle: 'italic',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#888',
    fontSize: 16,
  }
});