import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import { Tabs } from '../BottomTab';
import KnowYourNumbersScreen from '../../screens/KnowYourNumbersScreen';
import HomeScreen from '../../screens/HomeScreen';
import PDPScreen from '../../screens/PDPScreen';

export type StateType = {
  intro: {
    introState: boolean;
  };
  auth: {
    user: any;
    isSkipd: boolean;
    skipLogin: boolean;
  };
};
const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <NavigationContainer>
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={'HOME_SCREEN'} component={HomeScreen} />
      <Stack.Screen name={'PDP_SCREEN'} component={PDPScreen} />
    </Stack.Navigator>

    </NavigationContainer>
  );
};
export default MainStack;
