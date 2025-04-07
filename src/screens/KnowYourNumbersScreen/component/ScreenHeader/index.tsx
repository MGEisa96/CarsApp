import { View, StyleSheet } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import AppIcon from '../../../../componnet/AppIcon';
import { COLORS, horizontalScale, ICONS, normalizeFontSize, verticalScale, WIDTH } from '../../../../common';
import { AppText } from '../../../../componnet/AppText';

interface ScreenHeaderProps{
    screenName: string;
    withClose?: boolean;
}
const ScreenHeader = ({screenName,withClose}:ScreenHeaderProps) => {
    const {goBack} = useNavigation();
    const handlePressBack = ()=>{
        goBack();
    };
    return (
      <View style={styles.containerStyle}>
        <AppIcon
        name={ICONS.AntDesign.chevronLeft}
         type="AntDesign"
         color={COLORS.black}
         size={20}
         onPress={handlePressBack}
         iconWrapperStyle={styles.iconStyle}
         />
         <AppText style={styles?.titleStyle}>
            {screenName}
         </AppText>
         <AppIcon name={ICONS.MaterialIcons.close}
         type="MaterialIcons"
          color={COLORS.white}
          size={withClose ? 30 : 2}
          iconWrapperStyle={[styles.closeIconStyle,{backgroundColor: !withClose ? COLORS.white : COLORS.axaBlue}]}
          disabled={!withClose}
          onPress={handlePressBack}
        />
      </View>
    );
  };


export default ScreenHeader;
const styles = StyleSheet.create({
    containerStyle: {
        width: WIDTH,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: normalizeFontSize(16),
        backgroundColor: COLORS.white,
    },
    titleStyle: {
        fontSize: normalizeFontSize(18),
        color: COLORS.axaBlue,
        fontWeight: '600',
        position: 'absolute',
        alignSelf: 'center',
        width: '100%',
        textAlign: 'center',
    },
    closeIconStyle: {
      width: horizontalScale(40),
      height: verticalScale(40),
      borderRadius: 50,
      zIndex: 999,
    },
    iconStyle: {
      zIndex: 999,
      padding: normalizeFontSize(5),
    },
});
