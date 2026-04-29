import React, {useCallback, useEffect} from 'react';
import {AppNavigator} from './app/navigators/app-navigator';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from './app/theme/colors';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {useFonts} from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import {View} from 'react-native';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const App = () => {
  const [fontsLoaded, fontError] = useFonts({
    'Roboto-Regular': require('./assets/fonts/Roboto-Regular.ttf'),
    'Roboto-Medium': require('./assets/fonts/Roboto-Medium.ttf'),
    'Roboto-Bold': require('./assets/fonts/Roboto-Bold.ttf'),
    'Roboto-Light': require('./assets/fonts/Roboto-Light.ttf'),
    'Roboto-SemiBold': require('./assets/fonts/Roboto-SemiBold.ttf'),
    'Roboto-Black': require('./assets/fonts/Roboto-Black.ttf'),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded || fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <View style={{flex: 1}} onLayout={onLayoutRootView}>
        <SafeAreaView style={{flex: 1, backgroundColor: colors.background}}>
          <AppNavigator />
        </SafeAreaView>
      </View>
    </GestureHandlerRootView>
  );
};

export default App;
