import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const SORT_OPTIONS = [
  { label: '💰 Price: Low to High', value: 'price_asc' },
  { label: '⭐ Rating: High to Low', value: 'rating_desc' },
];

export default function SortBar({ selectedSort, onSelect }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sort by:</Text>
      <View style={styles.options}>
        {SORT_OPTIONS.map((option) => {
          const isActive = selectedSort === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              style={[styles.option, isActive && styles.optionActive]}
              onPress={() => onSelect(isActive ? null : option.value)}
              activeOpacity={0.7}
              accessibilityLabel={option.label}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
            >
              <Text style={[styles.optionText, isActive && styles.optionTextActive]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fafafa',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  options: {
    flexDirection: 'row',
    gap: 8,
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  optionActive: {
    borderColor: '#1a1a2e',
    backgroundColor: '#1a1a2e',
  },
  optionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555',
  },
  optionTextActive: {
    color: '#fff',
  },
});
