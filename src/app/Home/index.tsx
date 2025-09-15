import { Image, View } from 'react-native';
import { Button } from '@/components/Button';
import { styles } from './styles';
import { Input } from '@/components/Input/Index';

export default function Home() {
  return (
    <View style={styles.container}>
      <Image source={require('@/assets/logo.png')} style={styles.logo} />

      <View style={styles.form}>
        <Input placeholder="O que você precisa comprar?"></Input>
        <Button title="Adicionar" />
      </View>

      <View style={styles.content}>
        
      </View>
    </View>
  );
}
