import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { loadData } from '../services/storage';

export default function ShopProductsScreen({ route, navigation }) {
  const { shopId } = route.params || {};
  const [products, setProducts] = useState([]);
  useEffect(() => {
    loadData().then(d => {
      const prods = (d.products || []).filter(p => p.shopId === shopId);
      setProducts(prods);
    });
  }, [shopId]);
  return (
    <View style={{flex:1, padding:16}}>
      <Text style={styles.title}>Products</Text>
      <FlatList data={products} keyExtractor={i=>i.id} renderItem={({item})=>{
        return (
          <TouchableOpacity onPress={()=>navigation.navigate('ProductDetails', { productId: item.id })} style={styles.card}>
            <Image source={require('../assets/images/logo.png')} style={styles.img} />
            <View style={{flex:1, paddingLeft:12}}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.price} $</Text>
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
