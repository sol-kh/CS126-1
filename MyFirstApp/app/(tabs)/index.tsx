import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>

      <Image
        source={require('@/assets/images/KhiemPhoto.jpg')}
        style={styles.photo}
      />

      <Text style={styles.name}>Khiem Shiana O. Ligotopn</Text>
      <Text style={styles.course}>MMA Student - A303</Text>
      <Text style={styles.bio}>
        I am a Multimedia Arts student who enjoys doing creative projects and playing games.
      </Text>
    </View>
  );
}

// I replaced the default content with a custom profile layout using Image, Text, and styled components. 05/02/2026
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  photo: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
  },
  course: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },
  bio: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20,
  },
});