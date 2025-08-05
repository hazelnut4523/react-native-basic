import { Tabs } from "expo-router";
import { CogIcon, MapIcon, SearchIcon } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarStyle: { height: 55 } }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "검색",
          headerShown: false,
          tabBarIcon: ({ color }) => <SearchIcon color={color} />,
        }}
      />

        <Tabs.Screen
        name="map"
        options={{
          title: "지도",
          headerShown: false,
          tabBarIcon: ({ color }) => <MapIcon color={color} />,
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "설정",
          headerShown: false,
          tabBarIcon: ({ color }) => <CogIcon color={color} />,
        }}
      />
    </Tabs>
  );
}
