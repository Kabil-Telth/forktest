/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Applayout from './src/Applayout';
import Footer from './src/Footerlayout';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
      <NavigationContainer>
      <View style={styles.container}>
        {/* Navigation / main screens */}
        <View style={styles.content}>
          <Applayout />
        </View>

        {/* Footer always visible */}
        <Footer />
      </View>
    </NavigationContainer>
       
  ) 
}


const styles = StyleSheet.create({
  container: {
    marginTop: 50,
  },
  bigBlue: {
    color: 'blue',
    padding: 50,
    fontWeight: 'bold',
    fontSize: 30,
  },
  red: {
    color: 'red',
    fontSize:40
  },
   content: {
    flex: 1,
  }
})

export default App;
