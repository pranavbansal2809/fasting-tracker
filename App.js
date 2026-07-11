import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

import FastingScreen from "./src/screens/FastingScreen/FastingScreen";
import SettingsScreen from "./src/screens/SettingsScreen/SettingsScreen";
import WeightScreen from "./src/screens/WeightScreen/WeightScreen";
import { useStore } from "./src/store/useStore";

const Tab = createBottomTabNavigator();

export default function App() {
  const { theme } = useStore();
  const isDark = theme === "dark";

  return (
    <>
      {/* Dynamic Status Bar Fix */}
      <StatusBar
        style={isDark ? "light" : "dark"}
        backgroundColor={isDark ? "#121212" : "#F5F5F5"}
      />

      <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: {
              backgroundColor: isDark ? "#1E1E1E" : "#FFF",
              borderBottomWidth: 0,
              elevation: 0,
              shadowOpacity: 0,
            },
            headerTintColor: isDark ? "#FFF" : "#000",
            tabBarStyle: {
              backgroundColor: isDark ? "#1E1E1E" : "#FFF",
              borderTopWidth: 0,
              elevation: 0,
            },
            tabBarActiveTintColor: isDark ? "#00E676" : "#BB86FC",
            tabBarInactiveTintColor: "#888",
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === "Fast")
                iconName = focused ? "time" : "time-outline";
              else if (route.name === "Weight")
                iconName = focused ? "bar-chart" : "bar-chart-outline";
              else if (route.name === "Settings")
                iconName = focused ? "settings" : "settings-outline";
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen
            name="Fast"
            component={FastingScreen}
            options={{ title: "Fasting Timer" }}
          />
          <Tab.Screen
            name="Weight"
            component={WeightScreen}
            options={{ title: "Weight Log" }}
          />
          <Tab.Screen
            name="Settings"
            component={SettingsScreen}
            options={{ title: "Settings" }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
