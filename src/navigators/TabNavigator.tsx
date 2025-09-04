import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeScreen } from '../screens'

const TabNavigator = () => {
    const tab = createBottomTabNavigator()
  return (
    <tab.Navigator screenOptions={{
        headerShown: false
    }}>
        <tab.Screen name='HomeScreen' component={HomeScreen}/>
    </tab.Navigator>
  )
}

export default TabNavigator