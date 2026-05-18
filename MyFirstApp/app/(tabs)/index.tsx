import { Image, StyleSheet, Text, TextInput, View, Button, ScrollView } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);

  const message =
    count > 0
      ? `${name}, you tapped ${count} times!`
      : 'Tap the + button to start';

  return (
    <ScrollView contentContainerStyle={styles.screen}>

      <Image
        source={require('@/assets/images/KhiemPhoto.jpg')}
        style={styles.photo}
      />

      <TextInput
        style={styles.input}
        placeholder="Type your name..."
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.greeting}>
        {name === '' ? 'Please enter your name' : `Hello, ${name}!`}
      </Text>

      <Text style={styles.message}>
        {message}
      </Text>

      <View style={styles.buttonContainer}>
        <Button title="+" onPress={() => setCount(count + 1)} />
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Button title="RESET" onPress={() => setCount(0)} />
      </View>

    </ScrollView>
  );
}

// I updated my previous profile card for Laboratory 3 by adding name input, greeting message, counter buttons, dynamic messages, and ScrollView using useState. 05/18/2026
const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  photo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15,
  },
  input: {
    width: '85%',
    height: 35,
    borderWidth: 1,
    borderColor: '#555',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    marginBottom: 15,
  },
  greeting: {
    fontSize: 16,
    color: '#111',
    marginBottom: 10,
  },
  message: {
    fontSize: 15,
    color: '#333',
    marginBottom: 12,
  },
  buttonContainer: {
    width: '65%',
    backgroundColor: '#2196F3',
    paddingVertical: 8,
  },
});