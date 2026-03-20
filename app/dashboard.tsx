import { View, Text, Button } from "react-native";
import { useContext, useEffect } from "react";
import { useRouter } from "expo-router";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const router = useRouter();
  const { email, isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  // AUTH GUARD
  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn]);

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome!</Text>
      <Text>{email}</Text>

      <Button
        title="Go to Profile"
        onPress={() => router.push("/profile")}
      />

      <Button
        title="Logout"
        onPress={() => {
          setIsLoggedIn(false);
          router.replace("/login");
        }}
      />
    </View>
  );
}