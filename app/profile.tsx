import { useRouter } from "expo-router";
import { useContext } from "react";
import { Button, Text, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const router = useRouter();
  const { email } = useContext(AuthContext);

  return (
    <View style={{ padding: 20 }}>
      <Text>Profile</Text>
      <Text>Email: {email}</Text>
      <Text>Status: Active</Text>

      <Button title="Back" onPress={() => router.back()} />
    </View>
  );
}