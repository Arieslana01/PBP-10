import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { auth } from "./firebaseConfig";
import { saveUser } from "./storage";

export default function LoginScreen({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      saveUser(user.user);
      Alert.alert("Login berhasil!");
      onLoginSuccess();
    } catch (e) {
      Alert.alert("Login gagal", e.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Email:</Text>
      <TextInput 
        value={email} 
        onChangeText={setEmail} 
        style={{ borderWidth: 1, marginBottom: 10 }} 
      />

      <Text>Password:</Text>
      <TextInput 
        secureTextEntry
        value={password} 
        onChangeText={setPassword} 
        style={{ borderWidth: 1, marginBottom: 20 }} 
      />
      
      <Button title="Login" onPress={login} />
    </View>
  );
}
