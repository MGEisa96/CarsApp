import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';
import React, { useState, useMemo } from 'react';
import { COLORS } from '../../common';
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerSection}>
        <Header title="Discover Cars" />
        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by name, brand, or year..."
        />
      </View>

      <FlatList
        data={filteredCars}
        renderItem={renderCarItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
  headerSection: {
    backgroundColor: COLORS.white,
  },
  listContent: {
    paddingVertical: 8,
  },
});
