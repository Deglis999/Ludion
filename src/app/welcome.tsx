import { View, Text } from "react-native";

export default function Welcome() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Bem-vindo ao Ludion!</Text>
    </View>
  );
}