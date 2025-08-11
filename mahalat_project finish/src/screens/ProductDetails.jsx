import React, { useEffect, useState } from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { loadData } from '../services/storage';

export default function ProductDetails({ route }) {
  const { productId } = route.params || {};
  const [product, setProduct] = useState(null);
  useEffect(() => {
    loadData().then(d => {
      const p = (d.products || []).find(x=>x.id===productId);
      setProduct(p);
    });
  }, [productId]);
  if(!product) return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><Text>Loading...</Text></View>
  return (
    <View style={{flex:1,padding:16}}>
      <Image source={require('../assets/images/logo.png')} style={styles.img} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>{product.price} $</Text>
      <Text style={{marginTop:12}}>{product.description || ''}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  img:{ width:200, height:200, resizeMode:'contain', alignSelf:'center' },
  title:{ fontSize:20, fontWeight:'700', marginTop:12 },
  price:{ fontSize:18, color:'#333', marginTop:6 }
});
