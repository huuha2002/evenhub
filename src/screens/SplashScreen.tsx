/* eslint-disable react-native/no-inline-styles */
import { View, Text, Image } from 'react-native'
import React from 'react'


const SplashScreen = () => {
  return (
    <View style={{
        flex: 1,
        justifyContent: 'center', 
        alignItems:'center'
        }}>
      <Image 
      style={{width:200, height: 200}} 
      resizeMode='contain'
      source={require("../../src/assets/images/logo1.png")}/>
    </View>
  )
}

export default SplashScreen