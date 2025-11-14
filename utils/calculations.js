// utils/calculations.js

// Constantes pour le calcul de prix
const PRISE_EN_CHARGE = 7.50;
const PRIX_PAR_KM_JOUR = 1.50;
const PRIX_PAR_KM_NUIT = 2.00;
const RAYON_TERRE_KM = 6371;

/**
 * Calcule la distance entre deux coordonnées GPS en utilisant la formule Haversine
 * @param {Object} coord1 - {latitude, longitude}
 * @param {Object} coord2 - {latitude, longitude}
 * @returns {number} Distance en kilomètres (arrondie à 2 décimales)
 */
export function calculateDistance(coord1, coord2) {
  // Convertir les degrés en radians
  const toRad = (angle) => (angle * Math.PI) / 180;
  
  const lat1 = toRad(coord1.latitude);
  const lat2 = toRad(coord2.latitude);
  const deltaLat = toRad(coord2.latitude - coord1.latitude);
  const deltaLon = toRad(coord2.longitude - coord1.longitude);
  
  // Formule Haversine
  const a = 
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  const distance = RAYON_TERRE_KM * c;
  
  // Arrondir à 2 décimales
  return Math.round(distance * 100) / 100;
}

/**
 * Calcule le prix de la course en fonction de la distance et du mode (jour/nuit)
 * @param {number} distanceKm - Distance en kilomètres
 * @param {boolean} isNightMode - true si mode nuit, false si mode jour
 * @returns {number} Prix en DH (arrondi à 2 décimales)
 */
export function calculatePrice(distanceKm, isNightMode) {
  const prixParKm = isNightMode ? PRIX_PAR_KM_NUIT : PRIX_PAR_KM_JOUR;
  const prix = PRISE_EN_CHARGE + (distanceKm * prixParKm);
  
  // Arrondir à 2 décimales
  return Math.round(prix * 100) / 100;
}

/**
 * Calcule le temps estimé du trajet en fonction de la distance
 * @param {number} distanceKm - Distance en kilomètres
 * @returns {number} Temps en minutes (nombre entier)
 */
export function calculateTime(distanceKm) {
  const VITESSE_MOYENNE_KMH =40;
  const tempsHeures = distanceKm / VITESSE_MOYENNE_KMH;
  const tempsMinutes = tempsHeures * 60;
  
  // Retourner un nombre entier
  return Math.round(tempsMinutes);
}