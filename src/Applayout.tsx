import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Signin from './Auth/Signin';
import Signup from './Auth/Signup';
import HomeScreen from './Home/HomeScreen';

const Stack = createNativeStackNavigator();

const AppLayout = () => {
  return (
    <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen}/>
      <Stack.Screen name="Signin" component={Signin} />
      <Stack.Screen name="Signup" component={Signup} />
    </Stack.Navigator>
  );
};

export default AppLayout;