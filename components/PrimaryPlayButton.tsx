import { View, StyleSheet, Animated, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";

type Props = {
  size?: number;
};

export default function PrimaryPlayButton({ size = 84 }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const releaseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [pressed, setPressed] = useState(false);

  const pressIn = () => {
    if (releaseTimeout.current) {
      clearTimeout(releaseTimeout.current);
    }

    setPressed(true);

    Animated.spring(scale, {
      toValue: 0.97,
      speed: 16,
      bounciness: 0,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    releaseTimeout.current = setTimeout(() => {
      setPressed(false);

      Animated.spring(scale, {
        toValue: 1,
        speed: 12,
        bounciness: 0,
        useNativeDriver: true,
      }).start();
    }, 140);
  };

  return (
    <Pressable onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View
        style={[
          styles.button,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            transform: [{ scale }],
          },
        ]}
      >
        {/* Inner bottom depth ring */}
        {pressed && (
          <View style={styles.innerRingContainer}>
            <View style={styles.innerRingBottom} />
          </View>
        )}

        {/* Top plastic compression highlight */}
        {pressed && <View style={styles.innerHighlight} />}

        <Ionicons
          name="play"
          size={Math.round(size * 0.42)}
          color="#111"
          style={styles.icon}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#E6E6E6",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  icon: {
    marginLeft: 2,
    zIndex: 3,
  },

  innerRingContainer: {
    position: "absolute",
    inset: 0,
    borderRadius: 999,
    overflow: "hidden",
    zIndex: 1,
  },

  innerRingBottom: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "50%",
    borderBottomLeftRadius: 999,
    borderBottomRightRadius: 999,
    borderLeftWidth: 0.5,
    borderRightWidth: 0.5,
    borderBottomWidth: 7,
    borderColor: "rgba(0, 0, 0, 0.26)",
  },

  innerHighlight: {
    position: "absolute",
    top: 2,
    left: 2,
    right: 2,
    height: "45%",
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.35)",
    zIndex: 2,
  },
});
