import { useState } from "react";
import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function VotingScreen() {
  const [namaPemilih, setNamaPemilih] = useState("");
  const [voted, setVoted] = useState(false);
  const [started, setStarted] = useState(false);

  const handleVote = (pasangan) => {
    if (!namaPemilih.trim()) {
      Alert.alert("Peringatan", "Silakan masukkan nama Anda terlebih dahulu!");
      return;
    }
    setVoted(true);
    Alert.alert("Vote Berhasil ✅", `Anda memilih ${pasangan}!`);
  };

  if (!started) {
    return (
      <View style={styles.startContainer}>
        <Text style={styles.welcomeText}>Selamat Datang di</Text>
        <Text style={styles.title}>Pemilihan Ketua & Wakil Ketua Himpunan</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama Anda"
          value={namaPemilih}
          onChangeText={setNamaPemilih}
        />
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => {
            if (!namaPemilih.trim()) {
              Alert.alert("Peringatan", "Nama tidak boleh kosong!");
              return;
            }
            setStarted(true);
          }}
        >
          <Text style={styles.startButtonText}>Mulai Vote</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (voted) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successText}>🎉 Terima kasih, {namaPemilih}!</Text>
        <Text style={styles.successSubText}>Vote Anda telah berhasil dikirim.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Pilih Ketua & Wakil Ketua Himpunan</Text>

      <View style={styles.candidateContainer}>
        {/* Pasangan 1 */}
        <View style={styles.card}>
          <Image
            source={require("./assets/ini1.jpg")}
            style={styles.image}
          />
          <Text style={styles.name}>Aris & Ladya</Text>
          <Text style={styles.role}>Ketua & Wakil Ketua</Text>
          <TouchableOpacity
            style={styles.voteButton}
            onPress={() => handleVote("Aris & Ladya")}
          >
            <Text style={styles.voteText}>Vote</Text>
          </TouchableOpacity>
        </View>

        {/* Pasangan 2 */}
        <View style={styles.card}>
          <Image
            source={require("./assets/ini2.jpg")}
            style={styles.image}
          />
          <Text style={styles.name}>Maul & Kalas</Text>
          <Text style={styles.role}>Ketua & Wakil Ketua</Text>
          <TouchableOpacity
            style={styles.voteButton}
            onPress={() => handleVote("Maul & Kalas")}
          >
            <Text style={styles.voteText}>Vote</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  startContainer: {
    flex: 1,
    backgroundColor: "#f0f9ff",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },
  welcomeText: {
    fontSize: 20,
    color: "#333",
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  startButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#222",
  },
  candidateContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    width: "45%",
    alignItems: "center",
    padding: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  role: {
    color: "#555",
    marginBottom: 10,
  },
  voteButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 8,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  voteText: {
    color: "#fff",
    fontWeight: "600",
  },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e6f7ff",
  },
  successText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 10,
  },
  successSubText: {
    fontSize: 16,
    color: "#333",
  },
});
