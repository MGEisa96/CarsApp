import { StyleSheet, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import AppIcon from '../AppIcon';
import { COLORS, horizontalScale, ICONS, normalizeFontSize, verticalScale, WIDTH } from '../../common';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchInput = ({ value, onChangeText, placeholder = 'Search cars...' }: SearchInputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <View style={[styles.inputContainer, isFocused && styles.inputContainerFocused]}>
        <AppIcon 
          name={ICONS.Ionicons.searchOutline} 
          type={'Ionicons'} 
          color={isFocused ? COLORS.secondary : COLORS.textSecondary}
          size={20}
        />
        <TextInput 
          style={styles.inputStyle} 
          placeholder={placeholder} 
          placeholderTextColor={COLORS.textSecondary}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  container: {
    width: WIDTH,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
    backgroundColor: COLORS.white,
  },
  inputContainer: {
    width: '100%',
    height: verticalScale(52),
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: horizontalScale(16),
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputContainerFocused: {
    borderColor: COLORS.secondary,
    shadowOpacity: 0.15,
  },
  inputStyle: {
    flex: 1,
    height: '100%',
    fontSize: normalizeFontSize(15),
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
});
