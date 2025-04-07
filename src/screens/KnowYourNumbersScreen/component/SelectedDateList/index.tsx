import { View, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { COLORS, normalizeFontSize, verticalScale, WIDTH } from '../../../../common';
import { AppText } from '../../../../componnet/AppText';
import SelectedButton from '../SelectedButton';

export default function SelectedDateList({data}) {
    const [selected,setSelected] = useState(null);
    const renderItem = ({item})=>{
        return(
            <SelectedButton item={{label: item?.date,id: item?.id}} onPress={(item)=>{
                setSelected(item)
            }} isSelected={selected?.id === item?.id} />
        );
    };
  return (
    <View style={styles.containerStyle}>
      <AppText style={styles.titleStyle}>Whats the best date for you?</AppText>
      <FlatList
       data={data} horizontal renderItem={renderItem} contentContainerStyle={styles.contentContainerStyle}/>
    </View>
  );
}
const styles = StyleSheet.create({
    containerStyle: {
        marginTop: verticalScale(24),
        width: WIDTH,
        height: verticalScale(104),
        gap: normalizeFontSize(8),
    },
    contentContainerStyle: {
      gap: normalizeFontSize(12),
      paddingHorizontal: normalizeFontSize(16),
    },
    titleStyle: {
      fontSize: normalizeFontSize(22),
      fontWeight: 'bold',
      letterSpacing: 0,
      color: COLORS.textPrimary,
      paddingHorizontal: normalizeFontSize(16),
    },
});
