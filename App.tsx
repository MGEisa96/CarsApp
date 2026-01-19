import React from 'react';
import {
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
    // backgroundColor: COLORS.background,
  },
});

export default App;
