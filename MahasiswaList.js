import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { db } from "./firebaseConfig";

export default function MahasiswaList() {
  const [data, setData] = useState([]);

  const fetchMahasiswa = async () => {
    const col = collection(db, "mahasiswa");
    const snapshot = await getDocs(col);
    const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setData(list);
  };

  useEffect(() => {
    fetchMahasiswa();
  }, []);

  return (
    <View style={{ padding: 15 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 15 }}>
        Data Mahasiswa
      </Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>Nama: {item.nama}</Text>
            <Text>NIM: {item.nim}</Text>
            <Text>Jurusan: {item.jurusan}</Text>
            <Text>Angkatan: {item.angkatan}</Text>
          </View>
        )}
      />
    </View>
  );
}