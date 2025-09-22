import { FilterStatus } from '@/Types/FilterStatus';
import { Image, View } from 'react-native';
import { Button } from '@/components/Button';
import { Filter } from '@/components/Filter';
import { Input } from '@/components/Input/Index';
import { styles } from './styles';

export default function Home() {
  return (
    <View style={styles.container}>
      <Image source={require('@/assets/logo.png')} style={styles.logo} />

      <View style={styles.form}>
        <Input placeholder="O que você precisa comprar?"></Input>
        <Button title="Adicionar" />
      </View>

      <View style={styles.content}>
        <Filter status={FilterStatus.DONE} isActive={true} />
        <Filter status={FilterStatus.PENDING} isActive={false} />
      </View>
    </View>
  );
}
