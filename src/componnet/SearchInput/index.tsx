import { StyleSheet, TextInput, View } from 'react-native';
import React from 'react';
import AppIcon from '../AppIcon';
import { COLORS, horizontalScale, ICONS, normalizeFontSize, WIDTH } from '../../common';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchInput = ({ value, onChangeText, placeholder = 'Search cars...' }: SearchInputProps) => {
  return (
    <View style={styles.container}>
        <View style={styles.inputContainer}>
        <AppIcon name={ICONS.Ionicons.searchOutline} type={'Ionicons'} color={COLORS.textSecondary}/>
      <TextInput 
        style={styles.inputStyle} 
        placeholder={placeholder} 
        placeholderTextColor={COLORS.textSecondary}
        value={value}
        onChangeText={onChangeText}
      />
        </View>
    </View>
  );
};

export default SearchInput;

const styles = StyleSheet.create({
    container: {
        marginVertical: horizontalScale(12),
        width: WIDTH,
        paddingHorizontal: horizontalScale(16),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputContainer: {
        width: '100%',
        height: horizontalScale(48),
        flexDirection: 'row',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingHorizontal: horizontalScale(14),
        alignItems: 'center',
        gap: 8,
        backgroundColor: COLORS.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    inputStyle: {
        flex: 1,
        height: '100%',
        fontSize: normalizeFontSize(14),
        color: COLORS.textPrimary,
    },
});
