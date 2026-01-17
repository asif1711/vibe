import { View, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import PrimaryPlayButton from "./PrimaryPlayButton";

const WHEEL_SIZE = 220;
const CENTER_SIZE = 84;

type Direction = "top" | "bottom" | "left" | "right" | null;

export default function ClickWheel() {
  const [active, setActive] = useState<Direction>(null);

  const glow = (dir: Direction) => ({
    color: active === dir ? "#FFFFFF" : "#DDD",
    opacity: active === dir ? 1 : 0.75,
    shadowColor: active === dir ? "#FFFFFF" : "transparent",
    shadowRadius: active === dir ? 10 : 0,
  });

  return (
    <View style={styles.container}>
      <View style={styles.ring}>
        {/* TOP */}
        <Pressable
          style={[styles.quadrant, styles.top]}
          onPressIn={() => setActive("top")}
          onPressOut={() => setActive(null)}
        >
          <Ionicons name="volume-high" size={20} {...glow("top")} />
        </Pressable>

        {/* BOTTOM */}
        <Pressable
          style={[styles.quadrant, styles.bottom]}
          onPressIn={() => setActive("bottom")}
          onPressOut={() => setActive(null)}
        >
          <Ionicons name="volume-low" size={20} {...glow("bottom")} />
        </Pressable>

        {/* LEFT */}
        <Pressable
          style={[styles.quadrant, styles.left]}
          onPressIn={() => setActive("left")}
          onPressOut={() => setActive(null)}
        >
          <Ionicons name="play-back" size={20} {...glow("left")} />
        </Pressable>

        {/* RIGHT */}
        <Pressable
          style={[styles.quadrant, styles.right]}
          onPressIn={() => setActive("right")}
          onPressOut={() => setActive(null)}
        >
          <Ionicons name="play-forward" size={20} {...glow("right")} />
        </Pressable>

        {/* CENTER BUTTON */}
        <View style={styles.center}>
          <PrimaryPlayButton size={CENTER_SIZE} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },

  ring: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    borderRadius: WHEEL_SIZE / 2,
    backgroundColor: "#2A2A2E",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  quadrant: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },

  top: {
    top: 0,
    left: WHEEL_SIZE * 0.25,
    width: WHEEL_SIZE * 0.5,
    height: WHEEL_SIZE * 0.25,
  },

  bottom: {
    bottom: 0,
    left: WHEEL_SIZE * 0.25,
    width: WHEEL_SIZE * 0.5,
    height: WHEEL_SIZE * 0.25,
  },

  left: {
    left: 0,
    top: WHEEL_SIZE * 0.25,
    width: WHEEL_SIZE * 0.25,
    height: WHEEL_SIZE * 0.5,
  },

  right: {
    right: 0,
    top: WHEEL_SIZE * 0.25,
    width: WHEEL_SIZE * 0.25,
    height: WHEEL_SIZE * 0.5,
  },

  center: {
    position: "absolute",
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
  },
});
