import { useEffect, useRef } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

const SCREEN_WIDTH = Dimensions.get("window").width;
const TICK_SPACING = 10; // Spacing between each 0.1 decimal point
const ITEM_WIDTH = TICK_SPACING * 10; // 100px total per integer block
const CENTER_OFFSET = SCREEN_WIDTH / 2;

export default function WeightMeter({
  value,
  onValueChange,
  min = 30,
  max = 180,
  colors,
}) {
  const scrollViewRef = useRef(null);
  const items = Array.from({ length: max - min + 1 }, (_, i) => i + min);

  useEffect(() => {
    if (scrollViewRef.current) {
      setTimeout(() => {
        const initialOffset = (value - min) * ITEM_WIDTH;
        scrollViewRef.current.scrollTo({ x: initialOffset, animated: false });
      }, 100);
    }
  }, [min]);

  const handleScroll = (event) => {
    const xOffset = event.nativeEvent.contentOffset.x;
    const calculatedValue = min + xOffset / ITEM_WIDTH;

    if (calculatedValue >= min && calculatedValue <= max) {
      const roundedValue = parseFloat(calculatedValue.toFixed(1));
      if (roundedValue !== value) {
        onValueChange(roundedValue);
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Target Alignment Center Pointer */}
      <View
        style={[styles.centerIndicator, { backgroundColor: colors.primary }]}
      />

      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={TICK_SPACING}
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: CENTER_OFFSET - 5 }}
      >
        {items.map((item) => (
          <View key={item} style={[styles.integerBlock, { width: ITEM_WIDTH }]}>
            <View style={styles.ticksRow}>
              {/* 1 Major Tick Line for Whole Number */}
              <View
                style={[styles.majorTick, { backgroundColor: colors.text }]}
              />

              {/* 9 Minor Tick Lines for Decimals (.1 to .9) */}
              {Array.from({ length: 9 }).map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.minorTick,
                    {
                      backgroundColor: colors.subtext,
                      left: (index + 1) * TICK_SPACING,
                      height: index + 1 === 5 ? 18 : 10, // Make 0.5 slightly taller for tracking layout
                    },
                  ]}
                />
              ))}
            </View>
            <Text style={[styles.integerLabel, { color: colors.text }]}>
              {item}
            </Text>
          </View>
        ))}
        {/* End Cap Boundary Line */}
        <View style={{ width: 10 }}>
          <View style={[styles.majorTick, { backgroundColor: colors.text }]} />
          <Text style={[styles.integerLabel, { color: colors.text }]}>
            {max}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 90,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  centerIndicator: {
    position: "absolute",
    top: 0,
    width: 3,
    height: 45,
    borderRadius: 2,
    zIndex: 10,
  },
  integerBlock: { height: "100%", position: "relative" },
  ticksRow: {
    flexDirection: "row",
    width: "100%",
    position: "relative",
    height: 30,
  },
  majorTick: { width: 2, height: 30, position: "absolute", left: 0 },
  minorTick: { width: 1, position: "absolute", opacity: 0.5 },
  integerLabel: {
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 8,
    position: "absolute",
    left: -10,
    top: 25,
  },
});
