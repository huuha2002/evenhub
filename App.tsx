import React, { useEffect, useState } from 'react'
import SplashScreen from './src/screens/SplashScreen';
import AuthNavigator from './src/navigators/AuthNavigator';
import { NavigationContainer } from '@react-navigation/native';

const App = () => {
  const [IsSplash, setIsSplash] = useState(true);
  useEffect(()=>{
    const timeOut = setTimeout(()=>{
      setIsSplash(false);
    }, 1500);
    return () => clearTimeout(timeOut);
  }, []);
  return (
    IsSplash ? <SplashScreen/>
     : <NavigationContainer>
      <AuthNavigator/> 
       </NavigationContainer> 
  )
}

export default App