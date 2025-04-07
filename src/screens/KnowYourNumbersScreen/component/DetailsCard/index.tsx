/* eslint-disable react-native/no-inline-styles */
import { Image, ImageURISource, StyleSheet, View } from 'react-native';
import React from 'react';
import { AppText } from '../../../../componnet/AppText';
import { COLORS, horizontalScale, ICONS, normalizeFontSize } from '../../../../common';
import AppIcon from '../../../../componnet/AppIcon';

interface DetailsCardProps {
  profileImage:ImageURISource['uri'];
  name:string;
  placeholder: string;
  onPressFindOutMore: () => void;
}
export default function DetailsCard({profileImage,name,placeholder,onPressFindOutMore}:DetailsCardProps) {
  return (
    <View style={styles.cardContainerStyle}>
      <View style={{...styles.rowViewStyle,gap: normalizeFontSize(16)}}>
      <Image style={styles.avatarStyle} source={{uri:profileImage}} resizeMode={'cover'}/>
      <AppText style={styles.nameStyle}>{name}</AppText>
      </View>
      <AppText style={styles.placeHolderStyle}>
        {placeholder}
      </AppText>
      <View style={{
        ...styles.rowViewStyle,
        justifyContent: 'space-between',
        }}>
        <AppText onPress={onPressFindOutMore} style={styles.findMoreStyle}>
          Find out more
        </AppText>
        <AppIcon
        name={ICONS.AntDesign.chevronBottom}
        type={'AntDesign'}
        size={17}
        color={COLORS.axaBlue}
        onPress={onPressFindOutMore}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  cardContainerStyle: {
    backgroundColor: COLORS.white,
    padding: normalizeFontSize(16),
    gap: normalizeFontSize(13),
    borderRadius: normalizeFontSize(6),
    shadowColor: COLORS.gray600,
    shadowOpacity: 0.7,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    elevation: 8,
  },
  rowViewStyle: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  avatarStyle: {
    width: horizontalScale(60),
    height: horizontalScale(60),
    borderRadius: normalizeFontSize(80),
  },
  nameStyle: {
    fontSize: normalizeFontSize(22),
    fontWeight: 'bold',
    color: COLORS.black,
  },
  placeHolderStyle: {
    fontSize: normalizeFontSize(16),
    color: COLORS.text343C3D,
  },
  findMoreStyle: {
    fontSize: normalizeFontSize(16),
    color: COLORS.axaBlue,
    fontWeight: 'semibold',
    letterSpacing: 0.1,
  },
});
