import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";

import FastingScreen from "./screens/FastingScreen";
import WeightScreen from "./screens/WeightScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: "#1E1E1E",
            borderBottomWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: "#FFF",
          tabBarStyle: {
            backgroundColor: "#1E1E1E",
            borderTopWidth: 0,
            elevation: 0,
          },
          tabBarActiveTintColor: "#00E676",
          tabBarInactiveTintColor: "#888",
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === "Fast") {
              iconName = focused ? "time" : "time-outline";
              color = focused ? "#00E676" : color;
            } else if (route.name === "Weight") {
              iconName = focused ? "bar-chart" : "bar-chart-outline";
              color = focused ? "#BB86FC" : color;
            }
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
      </Tab.Navigator>
    </NavigationContainer>
  );
}
