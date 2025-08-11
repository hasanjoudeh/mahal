import React from 'react';
import { View, Text, Button, Image, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import seed from '../data/seed.json';

export default function HomeScreen({ navigation }) {
  const { t } = useTranslation();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../assets/images/logo.png')} style={styles.logo} />
      <Text style={styles.title}>{t('welcome')}</Text>
      <Button title={t('view_shops')} onPress={() => navigation.navigate('Shops')} />
      <View style={{height:20}} />
      <Button title={t('admin_panel')} onPress={() => navigation.navigate('Admin')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems:'center', padding:20 },
  logo: { width:140, height:140, resizeMode:'contain', marginBottom:10 },
  title: { fontSize:20, fontWeight:'600', marginBottom:12 }
});
