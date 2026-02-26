import { Link, } from 'expo-router';
import { Spacing } from "../../constants/theme";
import * as React from "react";
import { ActivityIndicator, Alert, Image, Platform, ScrollView, StyleSheet, View } from "react-native";


let onColor = "rgb(95,155,95)"

function showAlert(message: string) {
  if (Platform.OS === 'web') {
    window.alert(message);
  } else {
    Alert.alert(message);
  }
}


export default function App() {
  return (
    <>
      <View style={styles.container}>
        <Text style={styles.titleText}>Home screen</Text>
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
  screen: {
    flex: 1,
    backgroundColor: "#0F2F0A",
    padding: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: 0,
  },

  appbar: {
    backgroundColor: "transparent",
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  topRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  cityText: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
  },

  logo: {
    width: 32,
    height: 32,
  },

  stopIcon: {
    width: Spacing.lg,
    height: Spacing.lg,
    marginInlineStart: Spacing.md
  },

  iconBtnTight: {
    width: 24,
    height: 24,
  },

  hero: {
    alignItems: "center",
    color: "rgba(255,255,255,0.95)",
  },

  tempRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  tempText: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "300",
  },

  degreeMark: {
    color: "rgba(255,255,255,0.95)",
  },

  metaRight: {
    marginLeft: 14,
    marginTop: 22,
  },

  conditionText: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
  },

  hiloText: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "600",
  },

  illustrationWrap: {
    alignItems: "center",
    justifyContent: "center",
  },

  routesCard: {
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    paddingTop: Spacing.sm,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.25)",
  },

  stopsCard: {
    borderRadius: 12,
    padding: Spacing.sm,
    paddingTop: 0,
    margin: 0,
    backgroundColor: "rgba(25,25,25,0.5)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.5)",
  },

  routesRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  stoplistHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    margin: 0,
    padding: 0,
  },

  routesDay: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
  },

  routesTemps: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
  },

  divider: {
    opacity: 0.25,
  },

  hScrollTitle: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
    marginBottom: 10,
  },

  miniCard: {
    width: 120,
    marginRight: 12,
    borderRadius: 16,

    backgroundColor: "rgba(255,255,255,0.25)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.25)",
  },

  miniCardContent: {
    alignItems: "center",
  },

  miniDay: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "700",
  },

  miniTemps: {
    color: "rgba(255,255,255,0.95)",
    fontWeight: "800",
  },
});
