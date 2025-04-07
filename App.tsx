import React from 'react';
import {
  Platform,
  StyleSheet,
  View
} from 'react-native';
import MainStack from './src/navigation/MainStack';
import { COLORS } from './src/common';


function App(): React.JSX.Element {
  return (
    <View style={styles.sectionContainer} >
      <MainStack/>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    flex:1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'ios' ? '10%' : '5%',
  },
});

export default App;
