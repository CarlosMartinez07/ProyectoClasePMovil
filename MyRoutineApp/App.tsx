import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import CustomButton from './components/custombutton';


export default function App() {

  const handleOnPressPrimaryButton = () => {
    console.log("Imprimiendo desde boton 1");    
  }  

  const handleOnPressSecondaryButton = () => {
    console.log("Imprimiendo desde boton 2");
  }

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
     <CustomButton title="My App Button" onPressButton={handleOnPressPrimaryButton} disabled={false}/>
     <CustomButton title="My App Button #2" onPressButton={handleOnPressSecondaryButton} disabled={false}/>
     <CustomButton title="My App Button #3" onPressButton={handleOnPressSecondaryButton}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
