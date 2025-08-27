import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function FormScreen({ navigation }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    isbn: '',
    published_date: '',
    genre: ''
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add Book</Text>

      <TextInput style={styles.input} placeholder="Title"
        onChangeText={text => setForm({ ...form, title: text })} />
      <TextInput style={styles.input} placeholder="Author"
        onChangeText={text => setForm({ ...form, author: text })} />
      <TextInput style={styles.input} placeholder="ISBN"
        onChangeText={text => setForm({ ...form, isbn: text })} />
      <TextInput style={styles.input} placeholder="Published Date (YYYY-MM-DD)"
        onChangeText={text => setForm({ ...form, published_date: text })} />
      <TextInput style={styles.input} placeholder="Genre"
        onChangeText={text => setForm({ ...form, genre: text })} />

      <Button title="Submit" onPress={() => navigation.navigate("Confirmation", { form })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 }
});