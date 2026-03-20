import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome</Text>

      <Button
        title="Go to Login"
        onPress={() => router.replace("/login")}
      />
    </View>
  );
}