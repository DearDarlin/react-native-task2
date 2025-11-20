import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import React, { useState } from "react";

export default function UsersScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const [users, setUsers] = useState([
    { id: 1, name: "Олена Коваль", email: "olena@example.com", age: 28 },
    { id: 2, name: "Петро Сидоренко", email: "petro@example.com", age: 32 },
  ]);

  const addUser = () => {
    const isValidAge = !isNaN(age) && age > 0 && age < 150;

    if (!name.trim() || !email.trim() || !age.trim() || !isValidAge) {
      alert("Заповніть усі поля правильно. Вік має бути числом від 1 до 150.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      age: parseInt(age),
    };

    setUsers([...users, newUser]);

    setName("");
    setEmail("");
    setAge("");
  };

  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <Text style={styles.userName}>{item.name}</Text>
      <Text style={styles.userEmail}>{item.email}</Text>
      <Text style={styles.userAge}>Вік: {item.age}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Заповни форму</Text>

      <TextInput
        style={styles.input}
        placeholder="Ім'я"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Вік"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={addUser}>
        <Text style={styles.buttonText}>Додати користувача</Text>
      </TouchableOpacity>

      <Text style={styles.count}>Всього: {users.length}</Text>

      <FlatList 
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
  },
  
  input: {
    borderWidth: 1,
    borderColor: "#8a8888ff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },

  button: {
    backgroundColor: "orange",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
  },
  
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  count: {
    fontSize: 20,
    marginBottom: 10,
  },

  userCard: {
    backgroundColor: "#f9ec99ff",
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
  },

  userName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  userEmail: {
    fontSize: 16,
    color: "#535151ff",
  },

  userAge: {
    fontSize: 16,
    marginTop: 5,
  },
});