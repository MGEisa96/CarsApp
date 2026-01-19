import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useRoute, useNavigation } from '@react-navigation/native';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale, WIDTH } from '../../common';
import ImageCarousel from '../../componnet/ImageCarousel';
import ColorSelector from '../../componnet/ColorSelector';
import SpecItem from '../../componnet/SpecItem';
import AppIcon from '../../componnet/AppIcon';

interface CarSpec {
  engine: string;
  horsepower: string;
  fuelType: string;
  transmission: string;
  mileage: string;
  seats: number;
  trunk: string;
}

interface Car {
  id: number;
  name: string;
  brand: string;
  modelYear: string;
  price: string;
  priceNumber: number;
  colors: string[];
  images: string[];
  specs: CarSpec;
}

const PDPScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const car: Car = route.params?.car;
  const [selectedColor, setSelectedColor] = useState(car?.colors[0] || '#000000');

  const handleReserve = () => {
    Alert.alert(
      '🎉 Reservation Successful!',
      `You have successfully reserved this amazing ${car.name}!`,
      [
        {
          text: 'Continue Shopping',
          onPress: () => navigation.navigate('HOME_SCREEN'),
        },
        {
          text: 'Done',
          onPress: () => navigation.navigate('HOME_SCREEN'),
        },
      ]
    );
  };

  if (!car) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Car details not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Image Carousel */}
        <ImageCarousel images={car.images} />

        {/* Car Header */}
        <View style={styles.carHeader}>
          <View>
            <Text style={styles.brand}>{car.brand}</Text>
            <Text style={styles.carName}>{car.name}</Text>
          </View>
          <Text style={styles.price}>{car.price}</Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Year</Text>
            <Text style={styles.statValue}>{car.modelYear}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Seats</Text>
            <Text style={styles.statValue}>{car.specs.seats}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Trunk</Text>
            <Text style={styles.statValue}>{car.specs.trunk}</Text>
          </View>
        </View>

        {/* Color Selection */}
        <ColorSelector
          colors={car.colors}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
        />

        {/* Specifications */}
        <View style={styles.specsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.specsTitle}>Technical Specifications</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Premium</Text>
            </View>
          </View>
          <View style={styles.specsGrid}>
            <SpecItem icon="⚡" label="Engine" value={car.specs.engine} />
            <SpecItem icon="🏁" label="Horsepower" value={car.specs.horsepower} />
            <SpecItem icon="⛽" label="Fuel Type" value={car.specs.fuelType} />
            <SpecItem icon="⚙️" label="Transmission" value={car.specs.transmission} />
            <SpecItem icon="📏" label="Mileage" value={car.specs.mileage} />
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>About this vehicle</Text>
          <Text style={styles.infoText}>
            This {car.modelYear} {car.brand} {car.name} is in excellent condition and ready
            for immediate delivery. All factory specifications apply. Comprehensive warranty and
            after-sales support included.
          </Text>
        </View>

        <View style={styles.spacer} />
      </ScrollView>

      {/* Reserve Button */}
      <TouchableOpacity
        style={styles.reserveButton}
        onPress={handleReserve}
        activeOpacity={0.8}
      >
        <Text style={styles.reserveText}>Pay / Reserve Now</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default PDPScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  backButton: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: COLORS.white,
  },
  backText: {
    fontSize: normalizeFontSize(16),
    fontWeight: '600',
    color: COLORS.primary,
  },
  errorText: {
    fontSize: normalizeFontSize(16),
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: verticalScale(40),
  },
  carHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
    backgroundColor: COLORS.white,
    marginBottom: verticalScale(12),
  },
  brand: {
    fontSize: normalizeFontSize(13),
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  carName: {
    fontSize: normalizeFontSize(24),
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  price: {
    fontSize: normalizeFontSize(24),
    fontWeight: '800',
    color: COLORS.secondary,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
    gap: horizontalScale(8),
    marginBottom: verticalScale(12),
  },
  statItem: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: verticalScale(16),
    paddingHorizontal: horizontalScale(12),
    borderRadius: 10,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  statValue: {
    fontSize: normalizeFontSize(16),
    fontWeight: '700',
    color: COLORS.primary,
  },
  specsSection: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
    marginBottom: verticalScale(12),
    backgroundColor: COLORS.background,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(16),
  },
  specsTitle: {
    fontSize: normalizeFontSize(20),
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  badge: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: 12,
  },
  badgeText: {
    fontSize: normalizeFontSize(11),
    fontWeight: '600',
    color: COLORS.white,
    textTransform: 'uppercase',
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: horizontalScale(-4),
  },
  infoSection: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
    marginBottom: verticalScale(12),
    backgroundColor: COLORS.white,
  },
  infoTitle: {
    fontSize: normalizeFontSize(16),
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: verticalScale(8),
  },
  infoText: {
    fontSize: normalizeFontSize(13),
    color: COLORS.textSecondary,
    lineHeight: 20,
    fontWeight: '400',
  },
  spacer: {
    height: verticalScale(20),
  },
  reserveButton: {
    margin: horizontalScale(16),
    marginBottom: verticalScale(16),
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  reserveText: {
    fontSize: normalizeFontSize(16),
    fontWeight: '700',
    color: COLORS.white,
  },
});
