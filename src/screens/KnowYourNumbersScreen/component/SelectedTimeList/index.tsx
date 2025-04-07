import { View, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { COLORS, normalizeFontSize, verticalScale, WIDTH } from '../../../../common';
import { AppText } from '../../../../componnet/AppText';
import SelectedButton from '../SelectedButton';

export default function SelectedTimeList({data}) {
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
      <AppText style={styles.titleStyle}>Choose a time</AppText>
      <FlatList
      numColumns={3}
      scrollEnabled={false}
      columnWrapperStyle={styles.contentContainerStyle}
      data={data} renderItem={renderItem}
      />
    </View>
  );
}
const styles = StyleSheet.create({
    containerStyle: {
        marginTop: verticalScale(10),
        marginBottom: verticalScale(35),
        width: WIDTH,
        gap: normalizeFontSize(8),
    },
    contentContainerStyle: {
      gap: normalizeFontSize(12),
      paddingHorizontal: normalizeFontSize(18),
    },
    titleStyle: {
      paddingHorizontal: normalizeFontSize(16),
      fontSize: normalizeFontSize(22),
      fontWeight: 'bold',
      letterSpacing: 0,
      color: COLORS.textPrimary,
    },
});
