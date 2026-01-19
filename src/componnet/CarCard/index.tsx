import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';

interface Car {
  id: number;
  name: string;
  brand: string;
  modelYear: string;
  price: string;
  images: string[];
}

interface CarCardProps {
  car: Car;
  onPress: () => void;
}

const CarCard = ({ car, onPress }: CarCardProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: car.images[0] }}
          style={styles.image}
          resizeMode="cover"
          onLoadStart={() => {
            setIsLoading(true);
            setHasError(false);
          }}
          onLoad={() => {
            console.log(`✅ Image loaded for: ${car.name}`);
            setIsLoading(false);
          }}
          onError={() => {
            console.log(`❌ Image failed for: ${car.name}`);
            setIsLoading(false);
            setHasError(true);
          }}
        />
        {isLoading && !hasError && (
          <ActivityIndicator
            size="large"
            color={COLORS.secondary}
            style={styles.loader}
          />
        )}
        {hasError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>📷</Text>
            <Text style={styles.errorSubtext}>Image unavailable</Text>
          </View>
        )}
        <View style={styles.yearBadge}>
          <Text style={styles.yearText}>{car.modelYear}</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View>
          <Text style={styles.brand} numberOfLines={1}>{car.brand}</Text>
          <Text style={styles.name} numberOfLines={1}>{car.name}</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>{car.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CarCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: horizontalScale(12),
    marginVertical: verticalScale(8),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: verticalScale(200),
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    position: 'absolute',
    zIndex: 10,
  },
  errorContainer: {
    position: 'absolute',
    zIndex: 10,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 48,
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: normalizeFontSize(12),
    color: COLORS.textSecondary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  yearBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: COLORS.primary,
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: 8,
  },
  yearText: {
    fontSize: normalizeFontSize(12),
    fontWeight: '600',
    color: COLORS.white,
  },
  content: {
    padding: horizontalScale(12),
    justifyContent: 'space-between',
    flex: 1,
  },
  brand: {
    fontSize: normalizeFontSize(12),
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: verticalScale(4),
  },
  name: {
    fontSize: normalizeFontSize(16),
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: verticalScale(8),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: normalizeFontSize(14),
    fontWeight: '700',
    color: COLORS.secondary,
  },
});
