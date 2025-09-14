import { useState } from 'react';
import { Button, FlatList, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const image = {
  uri: 'https://i.pinimg.com/736x/6e/20/27/6e2027677b629dd1a086f936838f25ad.jpg',
};

export default function Atividade2() {
  const [names, setNames] = useState<string[]>([]);
  const [counter, setCounter] = useState(1);

  const addName = () => {
    setNames([...names, `Nome ${counter}`]);
    setCounter(counter + 1);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <ImageBackground source={image} resizeMode="cover" style={styles.image}>
          <View style={styles.buttonContainer}>
            <Button title="Adicionar novo nome" onPress={addName} />
          </View>

          <FlatList
            data={names}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
            style={styles.listOverlay}
            contentContainerStyle={{ paddingTop: 10 }}
          />
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
  },
  buttonContainer: {
    margin: 20,
    backgroundColor: '#00000080',
    padding: 10,
    borderRadius: 8,
    alignSelf: 'center',
    zIndex: 2,
  },
  listOverlay: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
  },
  listItem: {
    fontSize: 20,
    color: 'white',
    backgroundColor: '#00000080',
    padding: 10,
    marginBottom: 8,
    borderRadius: 8,
  },
});
