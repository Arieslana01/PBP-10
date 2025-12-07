import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem("user", JSON.stringify(user));
  } catch (e) {
    console.log("Error saving user:", e);
  }
};

export const getUser = async () => {
  try {
    const json = await AsyncStorage.getItem("user");
    return json ? JSON.parse(json) : null;
  } catch (e) {
    console.log("Error reading user:", e);
    return null;
  }
};

export const clearUser = async () => {
  try {
    await AsyncStorage.removeItem("user");
  } catch (e) {
    console.log("Error clearing user:", e);
  }
};
