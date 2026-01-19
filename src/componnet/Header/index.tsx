import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale, WIDTH } from '../../common';

const Header = ({ title = 'Discover Cars' }: { title?: string }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>Premium automotive marketplace</Text>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    width: WIDTH,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(24),
    backgroundColor: COLORS.primary,
    paddingTop: '14%',
  },
  content: {
    paddingTop: verticalScale(8),
  },
  title: {
    fontSize: normalizeFontSize(32),
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: verticalScale(8),
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: normalizeFontSize(14),
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
