import { useRouter } from "expo-router";
import { useContext, useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const router = useRouter();
  const { setEmail, setIsLoggedIn } = useContext(AuthContext);

  const [emailInput, setEmailInput] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!emailInput || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setEmail(emailInput);
    setIsLoggedIn(true);

    router.replace("/dashboard"); // aron dili mo balik sa login
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Login</Text>

      <TextInput
        placeholder="Email"
        value={emailInput}
        onChangeText={setEmailInput}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}