import React, { useState, useMemo } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { venues } from '../data/venues';
import VenueCard from '../components/VenueCard';
import FilterBar from '../components/FilterBar';
import SortBar from '../components/SortBar';

// Derive unique sports from data
const ALL_SPORTS = [...new Set(venues.map((v) => v.sport))];

export default function BrowseVenuesScreen() {
  const [selectedSport, setSelectedSport] = useState('All');
  const [selectedSort, setSelectedSort] = useState(null);

  const filteredAndSorted = useMemo(() => {
    let result = venues;

    // Filter
    if (selectedSport !== 'All') {
      result = result.filter((v) => v.sport === selectedSport);
    }

    // Sort
    if (selectedSort === 'price_asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'rating_desc') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedSport, selectedSort]);

  const renderItem = ({ item }) => <VenueCard venue={item} />;

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🏟️</Text>
      <Text style={styles.emptyText}>No venues found</Text>
      <Text style={styles.emptySubText}>Try a different filter</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Browse Venues</Text>
        <Text style={styles.headerSubtitle}>
          {filteredAndSorted.length} venue{filteredAndSorted.length !== 1 ? 's' : ''} available
        </Text>
      </View>

      {/* Filter by sport */}
      <FilterBar
        sports={ALL_SPORTS}
        selectedSport={selectedSport}
        onSelect={setSelectedSport}
      />

      {/* Sort options (bonus) */}
      <SortBar selectedSort={selectedSort} onSelect={setSelectedSort} />

      {/* Venue list */}
      <FlatList
        data={filteredAndSorted}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  header: {
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#aab4c8',
    marginTop: 4,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 24,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
