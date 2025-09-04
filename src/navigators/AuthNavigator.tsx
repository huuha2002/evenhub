import React from 'react'
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { LoginScreen } from '../screens';

const AuthNavigator = () => {
    const stack = createNativeStackNavigator();
  return (
    <stack.Navigator 
    screenOptions={{
        headerShown:false
        }}>
        <stack.Screen name='Login' component={LoginScreen}/>
    </stack.Navigator>
  )
}

export default AuthNavigator