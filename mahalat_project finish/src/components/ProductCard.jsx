import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={require('../assets/images/logo.png')} style={styles.img} />
      <View style={{flex:1, paddingLeft:12}}>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.price} $</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card:{ flexDirection:'row', padding:10, borderWidth:1, borderColor:'#eee', borderRadius:8, marginBottom:8, alignItems:'center' },
  img:{ width:64, height:64, borderRadius:8 },
  name:{ fontWeight:'700' }
});
