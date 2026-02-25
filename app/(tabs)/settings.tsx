import { Text, View, StyleSheet } from 'react-native';
import { Link, } from 'expo-router';
export default function SettingsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Settings screen</Text>
        </View>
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
