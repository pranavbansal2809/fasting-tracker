import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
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
