import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Головна</Text>

      <Link href="/users" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>КОРИСТУВАЧІ</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },

  title: {
    fontSize: 33,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#010101ff",
  },

  button: {
    backgroundColor: "orange",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 5,
  },

  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
