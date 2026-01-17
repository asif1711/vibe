import { Pressable, Animated, StyleSheet, Text, View } from "react-native";
import { useRef, useState } from "react";

type Props = {
  label: string;
  width?: number;
};

export default function ConsoleButton({ label, width = 90 }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const [pressed, setPressed] = useState(false);

  const pressIn = () => {
    setPressed(true);
    Animated.spring(scale, {
      toValue: 0.97,
      speed: 16,
      bounciness: 0,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    setTimeout(() => {
      setPressed(false);
      Animated.spring(scale, {
        toValue: 1,
        speed: 12,
        bounciness: 0,
        useNativeDriver: true,
      }).start();
    }, 80);
  };

  return (
    <Pressable onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View
        style={[
          styles.button,
          {
            width,
            transform: [{ scale }],
          },
        ]}
      >
        {/* Inner shadow when pressed */}
        {pressed && <View style={styles.innerShadow} />}

        {/* Top highlight when pressed */}
        {pressed && <View style={styles.innerHighlight} />}

        <Text style={styles.label}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 28,
    borderRadius: 6,
    backgroundColor: "#2C2C2F",

    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",

    // Outer depth (physical button)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 5,
  },

  label: {
    color: "#E6E6E6",
    fontSize: 12,
    letterSpacing: 1,
    fontWeight: "600",
    zIndex: 3,
  },

  innerShadow: {
    position: "absolute",
    inset: 0,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.35)",
    zIndex: 1,
  },

  innerHighlight: {
    position: "absolute",
    top: 1,
    left: 1,
    right: 1,
    height: "45%",
    borderRadius: 5,
    backgroundColor: "rgba(255,255,255,0.15)",
    zIndex: 2,
  },
});
