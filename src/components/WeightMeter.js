import { useEffect, useRef } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

const SCREEN_WIDTH = Dimensions.get("window").width;
const TICK_SPACING = SCREEN_WIDTH / 36; // Exactly 10px per 0.1 decimal step
const ITEM_WIDTH = TICK_SPACING * 10; // Exactly 100px per whole number unit
const CENTER_OFFSET = SCREEN_WIDTH / 2;

export default function WeightMeter({
  value,
  onValueChange,
  min = 50,
  max = 150,
  colors,
}) {
  const scrollViewRef = useRef(null);
  const items = Array.from({ length: max - min }, (_, i) => i + min);

  useEffect(() => {
    if (scrollViewRef.current) {
      setTimeout(() => {
        // Offset mapping to precise baseline
        const initialOffset = (value - min) * ITEM_WIDTH;
        scrollViewRef.current.scrollTo({ x: initialOffset, animated: false });
      }, 100);
    }
  }, [min]); // Re-runs layout lock if bounds change

  const handleScroll = (event) => {
    const xOffset = event.nativeEvent.contentOffset.x;

    // Strict pixel-to-decimal mapping evaluation
    const exactDecimalStep = Math.round(xOffset / TICK_SPACING) * 0.1;
    const calculatedValue = min + exactDecimalStep;

    if (calculatedValue >= min && calculatedValue <= max) {
      const roundedValue = parseFloat(calculatedValue.toFixed(1));
      if (roundedValue !== value) {
        onValueChange(roundedValue);
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Target Marker Indicator */}
      <View
        style={[styles.centerIndicator, { backgroundColor: colors.primary }]}
      />

      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={TICK_SPACING} // Locks dynamically exactly to our 10px subdivision boundaries
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingHorizontal: CENTER_OFFSET - TICK_SPACING * 4,
        }}
      >
        {items.map((item) => (
          <View key={item} style={[styles.integerBlock, { width: ITEM_WIDTH }]}>
            <View style={styles.ticksRow}>
              {/* Major Unit Marker */}
              <View
                style={[styles.majorTick, { backgroundColor: colors.text }]}
              />

              {/* 9 Subdivision Decimal Markers */}
              {Array.from({ length: 9 }).map((_, index) => {
                const step = index + 1;
                return (
                  <View
                    key={index}
                    style={[
                      styles.minorTick,
                      {
                        backgroundColor: colors.subtext,
                        left: step * TICK_SPACING,
                        height: step === 5 ? 18 : 12, // Differentiate the .5 midpoint
                      },
                    ]}
                  />
                );
              })}
            </View>
            <Text style={[styles.integerLabel, { color: colors.text }]}>
              {item}
            </Text>
          </View>
        ))}
        {/* Terminating Scale Block */}
        <View style={{ width: 30 }}>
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
    height: 95,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
    position: "relative",
  },
  centerIndicator: {
    position: "absolute",
    top: 0,
    width: 3,
    height: 48,
    borderRadius: 2,
    zIndex: 10,
  },
  integerBlock: {
    height: "100%",
    position: "relative",
  },
  ticksRow: {
    flexDirection: "row",
    width: "100%",
    position: "relative",
    height: 35,
  },
  majorTick: {
    width: 2.5,
    height: 32,
    position: "absolute",
    left: 0,
  },
  minorTick: {
    width: 1.5,
    position: "absolute",
    opacity: 0.4,
  },
  integerLabel: {
    fontSize: 13,
    fontWeight: "bold",
    position: "absolute",
    left: -12,
    top: 38,
  },
});
