import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import TabNavigator from './TabNavigator'

const MainNavigator = () => {
    const stack = createNativeStackNavigator()
  return (
    <stack.Navigator screenOptions={{
        headerShown: false
    }}>
        <stack.Screen name='main' component={TabNavigator}/>
    </stack.Navigator>
  )
}

export default MainNavigator