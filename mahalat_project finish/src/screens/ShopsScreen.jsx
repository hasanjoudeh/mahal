import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { loadData } from '../services/storage';

export default function ShopsScreen({ navigation }) {
  const { t } = useTranslation();
  const [shops, setShops] = useState([]);
  useEffect(() => {
    loadData().then(d => setShops(d.shops || []));
  }, []);
  return (
    <View style={{flex:1, padding:16}}>
      <Text style={styles.title}>{t('shops')}</Text>
      <FlatList data={shops} keyExtractor={i=>i.id} renderItem={({item})=>{
        return (
          <TouchableOpacity onPress={()=>navigation.navigate('ShopProducts', { shopId: item.id })} style={styles.card}>
            <Image source={item.image ? require('../assets/images/logo.png') : require('../assets/images/logo.png')} style={styles.img} />
            <View style={{flex:1, paddingLeft:12}}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.description}</Text>
            </View>
          </TouchableOpacity>
        );
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  title:{ fontSize:22, fontWeight:'700', marginBottom:8 },
  card:{ flexDirection:'row', padding:10, borderWidth:1, borderColor:'#eee', borderRadius:8, marginBottom:8, alignItems:'center' },
  img:{ width:64, height:64, borderRadius:8 }
});
