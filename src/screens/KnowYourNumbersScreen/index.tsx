import { View, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

import { AppText } from '../../componnet/AppText';
import { COLORS, horizontalScale, normalizeFontSize, verticalScale } from '../../common';
import DetailsCard from './component/DetailsCard';
import SelectedDateList from './component/SelectedDateList';
import ScreenHeader from './component/ScreenHeader';
import SelectedTimeList from './component/SelectedTimeList';
import IconWithText from './component/IconWithText';
import AppButton from '../../componnet/AppButton';
const dummyImage = 'https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const dummyDate= [
  {id:'0',date:  '11 Oct 2024'},
  {id:'1',date:  '11 Oct 2024'},
  {id:'2',date:  '11 Oct 2024'},
  {id:'3',date:  '11 Oct 2024'},
];
const dummyTimeList = [
  {id:'0',date:  '1:30am'},
  {id:'1',date:  '1:30am'},
  {id:'2',date:  '1:30am'},
  {id:'3',date:  '1:30am'},
  {id:'4',date:  '1:30am'},
  // {id:'5',date:  '1:30am'},
  // {id:'6',date:  '1:30am'},
  // {id:'7',date:  '1:30am'},
  // {id:'8',date:  '1:30am'},

]
export default function KnowYourNumbersScreen() {
    const {goBack} = useNavigation();
  return (
    <View style={styles.containerStyle}>
        <ScreenHeader screenName={'Know Your Numbers'} withClose/>
        <ScrollView contentContainerStyle={styles.contentContainerStyle}>

        
      <AppText style={styles.titleStyle}>Book session</AppText>
      <AppText style={styles.subTitleStyle}>Chosen clinician</AppText>
      <View style={styles.contentStyle}>
      <DetailsCard profileImage={dummyImage} name={'Jess Hayes'} placeholder={'Placeholder'} onPressFindOutMore={()=>{}} />
      </View>
      <SelectedDateList data={dummyDate}/>
      <SelectedTimeList data={dummyTimeList} />
      <IconWithText />
      <View style={styles.bottomStyle}>
      <AppButton label='Book now'/>
      </View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
    containerStyle: {
      flex:1,
    },
    contentContainerStyle: {
      paddingBottom: '10%',
    },
    titleStyle: {
        fontSize: normalizeFontSize(22),
        fontWeight: 'bold',
        marginVertical: verticalScale(16),
        marginHorizontal: horizontalScale(16),
        color: COLORS.text343C3D,
    },
    subTitleStyle: {
        marginHorizontal: horizontalScale(16),
        fontSize: normalizeFontSize(18),
        fontWeight: 'bold',
        color: COLORS.text343C3D,
    },
    contentStyle: {
      paddingTop: normalizeFontSize(16),
      paddingHorizontal: normalizeFontSize(16),
    },
    bottomStyle:{
      paddingHorizontal: normalizeFontSize(16),
      marginTop: verticalScale(22),
    },
});