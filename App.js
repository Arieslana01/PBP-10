import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Button, View } from "react-native";
import { auth } from "./firebaseConfig";
import LoginScreen from "./LoginScreen";
import MahasiswaList from "./MahasiswaList";
import { clearUser, getUser } from "./storage";
import VotingScreen from "./VotingScreen";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState("list"); // list | vote

  useEffect(() => {
    const checkLogin = async () => {
      const user = await getUser();
      if (user) setIsLoggedIn(true);
      setLoading(false);
    };
    checkLogin();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    await clearUser();
    setIsLoggedIn(false);
  };

  if (loading) {
    return null; // bisa diganti loading indicator
  }

  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Navigation buttons */}
      <View style={{ flexDirection: "row", justifyContent: "space-around", padding: 10 }}>
        <Button title="Data Mahasiswa" onPress={() => setScreen("list")} />
        <Button title="Voting Ketua" onPress={() => setScreen("vote")} />
        <Button title="Logout" color="red" onPress={handleLogout} />
      </View>

      {screen === "list" && <MahasiswaList />}
      {screen === "vote" && <VotingScreen />}
    </View>
  );
}

