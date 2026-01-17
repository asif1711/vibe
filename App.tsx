import { View, StyleSheet } from "react-native";
import ClickWheel from "./components/ClickWheel";
import ConsoleButton from "./components/ConsoleButton";

export default function App() {
  return (
    <View style={styles.container}>
      <ClickWheel />
      <View style={styles.bottomControls}>
        <ConsoleButton label="SHUFFLE" />
        <ConsoleButton label="REPEAT" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F0F12",
    justifyContent: "center",
    alignItems: "center",
  },

  bottomControls: {
  marginTop: 28,
  flexDirection: "row",
  justifyContent: "center",
  gap: 20,
},

});
