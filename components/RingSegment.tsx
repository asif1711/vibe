import { View, StyleSheet, Animated, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRef } from "react";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  position: "top" | "bottom" | "left" | "right";
};

export default function RingSegment({ icon, position }: Props) {
  const glow = useRef(new Animated.Value(0)).current;

  const pressIn = () => {
    Animated.timing(glow, {
      toValue: 1,
      duration: 120,
      useNativeDriver: false,
    }).start();
  };

  const pressOut = () => {
    Animated.timing(glow, {
      toValue: 0,
      duration: 160,
      useNativeDriver: false,
    }).start();
  };

  return (
    <View style={[styles.segment, styles[position]]}>
      <Pressable
        onPressIn={pressIn}
        onPressOut={pressOut}
        style={styles.pressable}
      >
        <View style={styles.inner}>
          {/* Glow halo */}
          <Animated.View
            style={[
              styles.glowOuter,
              { opacity: glow },
            ]}
          />
          <Animated.View
            style={[
              styles.glowInner,
              { opacity: glow },
            ]}
          />

          <Ionicons name={icon} size={22} color="#EAEAEA" />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  segment: {
    position: "absolute",
    width: "50%",
    height: "50%",
    // ❌ NO overflow hidden
  },

  pressable: {
    flex: 1,
  },

  inner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // ❌ NO background color
  },

  glowOuter: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#6AFFE6",
    opacity: 0.3,
  },

  glowInner: {
    position: "absolute",
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#9DFFF1",
  },

  /* placement */
  top: { top: 0, left: "25%" },
  bottom: { bottom: 0, left: "25%" },
  left: { left: 0, top: "25%" },
  right: { right: 0, top: "25%" },
});
