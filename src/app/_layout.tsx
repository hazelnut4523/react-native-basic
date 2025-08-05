import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Slot } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

const appTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#ffffff",
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={appTheme}>
      <SafeAreaView className="w-full h-full">
        <Slot />
      </SafeAreaView>
    </ThemeProvider>
  );
}
