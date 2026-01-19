import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, horizontalScale, normalizeFontSize, WIDTH } from '../../common';

const Header = ({ title = 'Discover Cars' }: { title?: string }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>Premium automotive marketplace</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    width: WIDTH,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: horizontalScale(16),
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.background,
  },
  title: {
    fontSize: normalizeFontSize(28),
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: horizontalScale(4),
  },
  subtitle: {
    fontSize: normalizeFontSize(13),
    color: COLORS.textSecondary,
    fontWeight: '400',
  },
});
