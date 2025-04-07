import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { AppText } from '../../../../componnet/AppText';
import { COLORS, normalizeFontSize, verticalScale } from '../../../../common';

interface SelectedButtonProps { 
    onPress: (item: {
        id: number;
        label: string;
    })=> void;
    isSelected: boolean;
    item: {
        id: number;
        label: string;
    }
}
export default function SelectedButton({ onPress, isSelected, item }:SelectedButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, isSelected && styles.selected]}
      onPress={()=>{
        onPress(item);
      }}
      activeOpacity={0.8}
    >
      <AppText style={[styles.text, isSelected && styles.selectedText]}>
        {item?.label}
      </AppText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: verticalScale(45),
    paddingHorizontal: normalizeFontSize(24),
    borderRadius: normalizeFontSize(16),
    borderWidth: 2,
    borderColor: COLORS.gray600,
    marginVertical: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: COLORS.interactiveBlue,
    borderColor: COLORS.interactiveBlue,
  },
  text: {
    color: COLORS.textPrimary,
    fontSize: normalizeFontSize(18),
    fontWeight: 'semibold',
  },
  selectedText: {
    color: '#fff',
    fontWeight: '600',
  },
});
