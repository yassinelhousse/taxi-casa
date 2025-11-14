import { router } from "expo-router";
import React, { useState, useEffect, use } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Switch,
  Button,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import {calculateDistance,calculatePrice,calculateTime} from '@/utils/calculations';
import {casaLocations} from '@/data/casaLocations';
import {useTaxiStore} from '@/store/useTaxiStore';





export default function MapScreen() {

  
 
  


  // Coordonnées de Casablanca
  const casaCoords = {
    latitude: 33.5731,
    longitude: -7.5898,
  };

  const [region, setRegion] = useState({
    ...casaCoords,
    latitudeDelta: 0.05,//zoom
    longitudeDelta: 0.05,//zoom
  });



  // Mode jour/nuit Récupérer le state et l'action depuis le store
  const isNightMode =useTaxiStore((state)=> state.isNightMode);
  const toggleNightMode = useTaxiStore((state)=>state.toggleNightMode);


  

  // 6 à 8 taxis rouges
  const [taxis, setTaxis] = useState<
    { id: number; latitude: number; longitude: number }[]
  >([]);

  // Génère des positions aléatoires autour de Casablanca
  useEffect(() => {
    const generated = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      latitude: casaCoords.latitude + (Math.random() - 0.5)*0.05 ,
      longitude: casaCoords.longitude + (Math.random() - 0.5)*0.05 ,
    }));
    setTaxis(generated);
  }, []);1

  // Animation simple (simulation du mouvement des taxis)
  useEffect(() => {
    const interval = setInterval(() => {
      setTaxis((prev) =>
        prev.map((taxi) => ({
          ...taxi,
          latitude: taxi.latitude + (Math.random() - 0.5) * 0.011,
          longitude: taxi.longitude + (Math.random() - 0.5) * 0.011,
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  

  return (
    <View style={styles.container}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation={true}
      >
        {/* Marqueur utilisateur */}
        <Marker
          coordinate={casaCoords}
          pinColor="blue"
          title="Vous êtes ici"
        />

        {/* Taxis rouges simulés */}
        {taxis.map((taxi) => (
          <Marker
            key={taxi.id}
            coordinate={{
              latitude: taxi.latitude,
              longitude: taxi.longitude,
            }}
            pinColor="red"
            title={`Taxi #${taxi.id + 1}`}
          />
        ))}
      </MapView>

      {/* Toggle Jour/Nuit */}
      <View style={styles.toggleContainer}>
        <Button
        title ={isNightMode? "🌙 Mode Nuit" : "☀️ Mode Jour"}
        onPress = {toggleNightMode}
          />

        
    
      </View>

      {/* Bouton Réserver */}
      <TouchableOpacity style={styles.button} onPress={()=> router.push('/booking')}> 
        <Text style={styles.buttonText}>Réserver un Taxi</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  toggleContainer: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  toggleText: {
    color: "white",
    marginRight: 8,
    fontWeight: "bold",
  },
  button: {
    position: "absolute",
    bottom: 60,
    alignSelf: "center",
    backgroundColor: "#000000ff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
