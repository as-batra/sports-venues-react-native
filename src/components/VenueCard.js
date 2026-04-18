import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const SPORT_COLORS = {
  Football: '#2ecc71',
  Badminton: '#3498db',
  Tennis: '#e67e22',
};

export default function VenueCard({ venue }) {
  const { name, sport, rating, location, price } = venue;
  const sportColor = SPORT_COLORS[sport] || '#8e44ad';

  const handleBookNow = () => {
    Alert.alert('Booking Confirmed', `Booking for ${name}`);
  };

  return (
    <View style={styles.card}>
      {/* Sport badge */}
      <View style={[styles.sportBadge, { backgroundColor: sportColor }]}>
        <Text style={styles.sportText}>{sport}</Text>
      </View>

      <Text style={styles.name}>{name}</Text>

      <View style={styles.row}>
        <Text style={styles.icon}>📍</Text>
        <Text style={styles.detail}>{location}</Text>
      </View>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <Text style={styles.icon}>⭐</Text>
          <Text style={styles.infoValue}>{rating.toFixed(1)}</Text>
          <Text style={styles.infoLabel}>Rating</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoItem}>
          <Text style={styles.icon}>💰</Text>
          <Text style={styles.infoValue}>₹{price}</Text>
          <Text style={styles.infoLabel}>Per Hour</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.bookButton}
        onPress={handleBookNow}
        activeOpacity={0.8}
        accessibilityLabel={`Book Now at ${name}`}
        accessibilityRole="button"
      >
        <Text style={styles.bookButtonText}>Book Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  sportBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  sportText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 14,
    marginRight: 4,
  },
  detail: {
    fontSize: 14,
    color: '#666',
  },
  infoRow: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    alignItems: 'center',
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
    marginTop: 2,
  },
  infoLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#e0e0e0',
  },
  bookButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
