import { StyleSheet, View } from 'react-native';
import React from 'react';
import AppIcon from '../../../../componnet/AppIcon';
import { AppText } from '../../../../componnet/AppText';
import { COLORS, ICONS, normalizeFontSize } from '../../../../common';

export default function IconWithText({
  onPressCheckBox,
  onPressTerms,
  isSelected,
}) {
  return (
    <View style={styles.rowViewStyle}>
        <AppIcon
        onPress={onPressCheckBox}
        name={ICONS.Ionicons.square_outline}
        type={'Ionicons'}
        color={COLORS.border}
        />
      <AppText style={styles.labelStyle}>By booking an appointment, you agree to the following
        <AppText style={styles.termsAndConStyle}
        onPress={onPressTerms}
        >
        terms & conditions.
        </AppText>
      </AppText>
    </View>
  );
}
const styles = StyleSheet.create({
    rowViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: normalizeFontSize(16),
    },
    labelStyle: {
        fontSize: normalizeFontSize(14),
        color: COLORS.textPrimary,
        fontWeight: 'semibold',
        letterSpacing: 0.1,
        paddingHorizontal: normalizeFontSize(8),
    },
    termsAndConStyle: {fontSize: normalizeFontSize(14),
        color: COLORS.axaBlue,
        fontWeight: 'semibold',
        letterSpacing: 0.1,
    },
});