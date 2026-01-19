import { ActivityIndicator, FlatList, StyleSheet, Text, View, ViewStyle } from 'react-native';
import React, { useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { COLORS, HEIGHT, WIDTH, normalizeFontSize } from '../../common';

interface ImageCarouselProps {
  images: string[];
}

const ImageCarousel = ({ images }: ImageCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadingIndex, setLoadingIndex] = useState<number | null>(0);
  const [errorIndices, setErrorIndices] = useState<Set<number>>(new Set());

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(scrollPosition / WIDTH);
    setActiveIndex(currentIndex);
  };

  const handleImageError = (index: number) => {
    setLoadingIndex(null);
    setErrorIndices(prev => new Set(prev).add(index));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        renderItem={({ item, index }) => (
          <View style={styles.imageWrapper}>
            <FastImage
              source={{ uri: item }}
              style={styles.image}
              resizeMode={FastImage.resizeMode.cover}
              fallback
              onLoadStart={() => setLoadingIndex(index)}
              onLoad={() => setLoadingIndex(null)}
              onError={() => handleImageError(index)}
            />
            {loadingIndex === index && !errorIndices.has(index) && (
              <ActivityIndicator
                size="large"
                color={COLORS.secondary}
                style={styles.loader}
              />
            )}
            {errorIndices.has(index) && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>📷</Text>
                <Text style={styles.errorSubtext}>Image unavailable</Text>
              </View>
            )}
          </View>
        )}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        scrollEventThrottle={16}
        onScroll={handleScroll}
        showsHorizontalScrollIndicator={false}
      />

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {images.map((_, index) => {
          const isActive = activeIndex === index;
          const dotStyle: ViewStyle = {
            backgroundColor: isActive ? COLORS.secondary : COLORS.border,
            opacity: isActive ? 1 : 0.5,
          };
          return (
            <View
              key={index}
              style={[styles.dot, dotStyle]}
            />
          );
        })}
      </View>
    </View>
  );
};

export default ImageCarousel;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },
  imageWrapper: {
    width: WIDTH,
    height: HEIGHT * 0.35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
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
    fontSize: 64,
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: normalizeFontSize(14),
    color: COLORS.textSecondary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
