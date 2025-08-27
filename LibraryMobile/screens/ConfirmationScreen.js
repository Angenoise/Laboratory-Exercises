import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { form } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book Submitted!</Text>
      <Text>Title: {form.title}</Text>
      <Text>Author: {form.author}</Text>
      <Text>ISBN: {form.isbn}</Text>
      <Text>Published Date: {form.published_date}</Text>
      <Text>Genre: {form.genre}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 }
});
