// app/booking.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  Alert
} from 'react-native';
import { router } from 'expo-router';
import { Picker } from '@react-native-picker/picker';
import { casaLocations } from '@/data/casaLocations';
import { calculateDistance, calculatePrice, calculateTime } from '@/utils/calculations';
import { useTaxiStore } from '@/store/useTaxiStore';

export default function Booking() {
  // State pour les pickers
  const [depart, setDepart] = useState(casaLocations[0].id);
  const [destination, setDestination] = useState(casaLocations[1].id);
  
  // Récupérer le mode nuit depuis Zustand
  const isNightMode = useTaxiStore((state) => state.isNightMode);
  
  // Trouver les lieux sélectionnés
  const lieuDepart = casaLocations.find(l => l.id === depart);
  const lieuDestination = casaLocations.find(l => l.id === destination);
  
  // Calculer les résultats si les lieux sont différents
  let distance = 0;
  let prix = 0;
  let temps = 0;
  
  if (depart !== destination && lieuDepart && lieuDestination) {
    distance = calculateDistance(lieuDepart.coordinates, lieuDestination.coordinates);
    prix = calculatePrice(distance, isNightMode);
    temps = calculateTime(distance);
  }
  
  const handleConfirm = () => {
    console.log("=== RÉSERVATION CONFIRMÉE ===");
    console.log(`Départ: ${lieuDepart.name}`);
    console.log(`Destination: ${lieuDestination.name}`);
    console.log(`Distance: ${distance} km`);
    console.log(`Prix: ${prix} DH`);
    console.log(`Temps: ${temps} minutes`);
    console.log(`Mode: ${isNightMode ? 'Nuit' : 'Jour'}`);
    console.log("============================");
  };
  
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}> Réserver un Taxi</Text>
      </View>
      
      {/* Picker Départ */}
      <View style={styles.section}>
        <Text style={styles.label}> Point de Départ</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={depart}
            onValueChange={(value) => setDepart(value)}
            style={styles.picker}
          >
            {casaLocations.map((lieu) => (
              <Picker.Item 
                key={lieu.id} 
                label={lieu.name} 
                value={lieu.id} 
              />
            ))}
          </Picker>
        </View>
      </View>
      
      {/* Picker Destination */}
      <View style={styles.section}>
        <Text style={styles.label}> Destination</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={destination}
            onValueChange={(value) => setDestination(value)}
            style={styles.picker}
          >
            {casaLocations.map((lieu) => (
              <Picker.Item 
                key={lieu.id} 
                label={lieu.name} 
                value={lieu.id} 
              />
            ))}
          </Picker>
        </View>
      </View>
      
      {/* Warning si même lieu */}
      {depart === destination && (
        <View style={styles.warningCard}>
          <Text style={styles.warningText}>
            ⚠️ Veuillez choisir des lieux différents
          </Text>
        </View>
      )}
      
      {/* Card des résultats */}
      {depart !== destination && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}> Détails de la Course</Text>
          
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Distance:</Text>
            <Text style={styles.resultValue}>{distance} km</Text>
          </View>
          
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Temps estimé:</Text>
            <Text style={styles.resultValue}>{temps} minutes</Text>
          </View>
          
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Tarif:</Text>
            <Text style={styles.resultValue}>
              {isNightMode ? '🌙 Nuit' : '☀️ Jour'}
            </Text>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Prix Total:</Text>
            <Text style={styles.priceValue}>{prix} DH</Text>
          </View>
        </View>
      )}
      
      {/* Bouton Confirmer */}
      {depart !== destination && (
        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmButtonText}>
             Confirmer la Réservation
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#111111ff',
    paddingLeft: 120,
    padding: 20,
    paddingTop: 50,
  },
  backButton: {
    marginBottom: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  warningCard: {
    backgroundColor: '#FFF3CD',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA000',
  },
  warningText: {
    color: '#856404',
    fontSize: 16,
    textAlign: 'center',
  },
  resultCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1976D2',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: '#666',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 15,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  priceValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D32F2F',
  },
  confirmButton: {
    backgroundColor: '#2E7D32',
    margin: 15,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});