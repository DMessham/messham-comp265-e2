import {  Text, View, StyleSheet } from 'react-native';
 import { Link, } from 'expo-router'; 

export default function App() {
  return (
    <>
    <View style={styles.container}>
      <Text style={styles.text}>Home screen</Text>
      <Link href="/profile/about" style={styles.button}>
        Go to About screen
      </Link>
      <Link href="/home/details" style={styles.button}>
        Go to Details screen
      </Link>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16
  },
  text: {
    color: '#fff',
  },
  titleText: {
    color: '#fff',
    fontSize: 36
  },
  labelText: {
    color: '#fff8',
    fontSize: 20
  },
  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
