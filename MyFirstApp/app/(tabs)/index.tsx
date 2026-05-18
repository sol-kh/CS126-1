import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [name, setName] = useState('');

  return (
    <View style={styles.screen}>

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
        Hello, {name}!
      </Text>
    </View>
  );
}

// I updated the previous profile card I made for Laboratory 2 Acitvity by adding TextInput and useState to make it interactive. 05/18/2026
const styles = StyleSheet.create({
  screen: {
    flex: 1,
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
    width: 170,
    height: 35,
    borderWidth: 1,
    borderColor: '#555',
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    marginBottom: 15,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
  },
});