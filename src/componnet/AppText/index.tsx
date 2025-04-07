import React, {FC} from 'react';
import {Text, StyleSheet, TextStyle, I18nManager} from 'react-native';
import { COLORS, normalizeFontSize } from '../../common';

interface Props {
  style?: AppTextStyle;
  children: any;
  numberOfLines?: number;
  onPress?: () => void;
}
export type AppTextStyle = Array<TextStyle> | TextStyle | undefined | any;

export const AppText: FC<Props> = ({
  style,
  children,
  numberOfLines,
  onPress,
  ...props
}) => (
  <Text
    numberOfLines={numberOfLines}
    style={[styles.default, style]}
    onPress={onPress}
    {...props}>
    {children}
  </Text>
);

const styles = StyleSheet.create({
  default: {
    fontSize: normalizeFontSize(15),
    color: COLORS.black,
    textAlign: I18nManager.isRTL ? 'left' : 'left',
  },
});
