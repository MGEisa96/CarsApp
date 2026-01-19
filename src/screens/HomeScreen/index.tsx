import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import React, { useState, useMemo } from 'react';
import { COLORS, normalizeFontSize, verticalScale, horizontalScale } from '../../common';
import Header from '../../componnet/Header';
import SearchInput from '../../componnet/SearchInput';
import CarCard from '../../componnet/CarCard';
import carsData from '../../data/cars.json';
import { useNavigation } from '@react-navigation/native';

interface Car {
  id: number;
  name: string;
  brand: string;
  modelYear: string;
  price: string;
  priceNumber: number;
  colors: string[];
  images: string[];
  specs: {
    engine: string;
    horsepower: string;
    fuelType: string;
    transmission: string;
    mileage: string;
    seats: number;
    trunk: string;
  };
}

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter cars based on search query
  const filteredCars = useMemo(() => {
    if (!searchQuery.trim()) {
      return carsData as Car[];
    }

    const query = searchQuery.toLowerCase();
    return (carsData as Car[]).filter(car =>
      car.name.toLowerCase().includes(query) ||
      car.brand.toLowerCase().includes(query) ||
      car.modelYear.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleCarPress = (car: Car) => {
    navigation.navigate('PDP_SCREEN', { car });
  };

  const renderCarItem = ({ item }: { item: Car }) => (
    <CarCard car={item} onPress={() => handleCarPress(item)} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🔍</Text>
      <Text style={styles.emptyTitle}>No cars found</Text>
      <Text style={styles.emptySubtitle}>Try adjusting your search criteria</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Discover Cars" />
      <SearchInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search by name, brand, or year..."
      />

      <FlatList
        data={filteredCars}
        renderItem={renderCarItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingVertical: verticalScale(8),
    paddingBottom: verticalScale(20),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScale(16),
    minHeight: 400,
  },
  emptyIcon: {
    fontSize: normalizeFontSize(64),
    marginBottom: verticalScale(16),
  },
  emptyTitle: {
    fontSize: normalizeFontSize(18),
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: verticalScale(8),
  },
  emptySubtitle: {
    fontSize: normalizeFontSize(14),
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
