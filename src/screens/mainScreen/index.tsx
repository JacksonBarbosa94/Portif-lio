import React from 'react';
import { Alert, Image, Linking, Pressable, Text, View } from 'react-native';
import { styles } from './style';
import Capa from '../../../assets/WhatsApp Image 2025-09-12 at 20.11.59.jpeg';



type MainScreenProps = {
  onNavigateToSkills: () => void;
};

export function mainScreen({ onNavigateToSkills }: MainScreenProps) {
  const handleOpenLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);

    if (!supported) {
      Alert.alert('Link invalido', 'Nao foi possivel abrir este link.');
      return;
    }

    await Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
    <Image style={styles.image} source={Capa} />
    <Text style={styles.text}>Jackson Barbosa</Text>

    <Text
      style={styles.links}
      onPress={() => handleOpenLink('https://www.linkedin.com/in/jackson-barbosa-6a9b2b1b0/')}
    >
      LinkedIn
    </Text>
    <Text
      style={styles.links}
      onPress={() => handleOpenLink('https://www.github.com/jacksonbarbosa')}
    >
      GitHub
    </Text>
    <Text
      style={styles.links}
      onPress={() => handleOpenLink('jacksonboaviagem@outlook.com')}
    >
        Email
    </Text>

    <Pressable style={styles.navButton} onPress={onNavigateToSkills}>
      <Text style={styles.navButtonText}>Ir para Skills</Text>
    </Pressable>

    </View>
  );
}