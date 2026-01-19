import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';

interface SpecItemProps {
  label: string;
  value: string | number;
  icon?: string;
}

const SpecItem = ({ label, value, icon }: SpecItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {icon && <Text style={styles.icon}>{icon}</Text>}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default SpecItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: '45%',
    paddingHorizontal: horizontalScale(14),
    paddingVertical: verticalScale(14),
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: horizontalScale(4),
    marginVertical: verticalScale(6),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(6),
  },
  icon: {
    fontSize: 16,
    marginRight: horizontalScale(6),
  },
  label: {
    fontSize: normalizeFontSize(11),
    color: COLORS.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: normalizeFontSize(15),
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
});
