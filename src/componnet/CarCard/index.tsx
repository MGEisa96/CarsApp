import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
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
      activeOpacity={0.7}
      onPress={onPress}
    >
      {/* Image Container */}
      <View style={styles.imageContainer}>
        <FastImage
          source={{ uri: car.images[0] }}
          style={styles.image}
          resizeMode={FastImage.resizeMode.cover}
          fallback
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
        
        {/* Loading Overlay */}
        {isLoading && !hasError && (
          <View style={styles.overlayContainer}>
            <ActivityIndicator
              size="large"
              color={COLORS.secondary}
            />
          </View>
        )}
        
        {/* Error Overlay */}
        {hasError && (
          <View style={styles.errorOverlay}>
            <Text style={styles.errorText}>📷</Text>
            <Text style={styles.errorSubtext}>Image unavailable</Text>
          </View>
        )}
        
        {/* Year Badge */}
        <View style={styles.yearBadge}>
          <Text style={styles.yearText}>{car.modelYear}</Text>
        </View>
      </View>

      {/* Card Content */}
      <View style={styles.content}>
        {/* Brand & Name */}
        <View style={styles.header}>
          <Text style={styles.brand} numberOfLines={1}>{car.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>{car.name}</Text>
        </View>

        {/* Price Section */}
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Price</Text>
            <Text style={styles.price}>{car.price}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CarCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginHorizontal: horizontalScale(12),
    marginVertical: verticalScale(10),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: verticalScale(220),
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlayContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  errorOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(243, 244, 246, 0.95)',
  },
  errorText: {
    fontSize: normalizeFontSize(56),
    marginBottom: verticalScale(8),
  },
  errorSubtext: {
    fontSize: normalizeFontSize(12),
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  yearBadge: {
    position: 'absolute',
    top: verticalScale(12),
    right: horizontalScale(12),
    backgroundColor: COLORS.primary,
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  yearText: {
    fontSize: normalizeFontSize(12),
    fontWeight: '700',
    color: COLORS.white,
  },
  content: {
    padding: horizontalScale(14),
    justifyContent: 'space-between',
    flex: 1,
  },
  header: {
    marginBottom: verticalScale(12),
  },
  brand: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: verticalScale(2),
  },
  name: {
    fontSize: normalizeFontSize(18),
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: verticalScale(2),
  },
  price: {
    fontSize: normalizeFontSize(20),
    fontWeight: '800',
    color: COLORS.accent,
  },
});
