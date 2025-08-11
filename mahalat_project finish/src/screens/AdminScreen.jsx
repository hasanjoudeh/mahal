import React, { useEffect, useState } from 'react';
import { View, Text, Button, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { loadData, saveData } from '../services/storage';

const ADMIN_PASSWORD = '12345678';

export default function AdminScreen(){
  const [authenticated, setAuthenticated] = useState(false);
  const [entered, setEntered] = useState('');
  const [data, setData] = useState({shops:[], products:[]});
  const [name, setName] = useState('');
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [selectedImageBase64, setSelectedImageBase64] = useState(null);

  useEffect(()=>{ loadData().then(d=>setData(d || {shops:[], products:[]})); },[]);

  const tryLogin = () => {
    if(entered === ADMIN_PASSWORD){
      setAuthenticated(true);
      setEntered('');
    } else {
      Alert.alert('خطأ', 'كلمة المرور خاطئة');
    }
  }

  const addShop = async () => {
    if(!name) return Alert.alert('تنبيه','ادخل اسم المتجر');
    const id = 'shop_' + Date.now();
    const s = { id, name, image: selectedImageBase64 || 'assets/images/logo.png', description: '' };
    const next = {...data, shops: [s, ...(data.shops || [])]};
    setData(next);
    await saveData(next);
    setName('');
    setSelectedImageBase64(null);
  }

  const addProduct = async () => {
    if(!productName || !productPrice) return Alert.alert('تنبيه','أدخل اسم وسعر المنتج');
    const id = 'prod_' + Date.now();
    const p = { id, shopId: data.shops && data.shops[0] ? data.shops[0].id : 'shop_default', name: productName, price: parseFloat(productPrice), image: selectedImageBase64 || 'assets/images/logo.png', category:'uncategorized', description:'' };
    const next = {...data, products: [p, ...(data.products || [])]};
    setData(next);
    await saveData(next);
    setProductName(''); setProductPrice(''); setSelectedImageBase64(null);
  }

  const removeShop = async (id) => {
    const next = {...data, shops: (data.shops || []).filter(s=>s.id !== id), products: (data.products || []).filter(p=>p.shopId !== id)};
    setData(next);
    await saveData(next);
  }

  const removeProduct = async (id) => {
    const next = {...data, products: (data.products || []).filter(p=>p.id !== id)};
    setData(next);
    await saveData(next);
  }

  // handle file input (web)
  const onFileChange = (evt) => {
    const file = evt.target.files && evt.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(e){
      setSelectedImageBase64(e.target.result);
    }
    reader.readAsDataURL(file);
  }

  if(!authenticated){
    return (
      <View style={styles.center}>
        <Text style={styles.title}>لوحة الإدارة - تسجيل الدخول</Text>
        <TextInput placeholder="كلمة المرور" secureTextEntry value={entered} onChangeText={setEntered} style={styles.input} />
        <Button title="دخول" onPress={tryLogin} />
      </View>
    );
  }

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={styles.title}>لوحة الإدارة</Text>

      <Text style={{marginTop:12,fontWeight:'700'}}>إضافة متجر جديد</Text>
      <TextInput placeholder="اسم المتجر" value={name} onChangeText={setName} style={styles.input} />
      {Platform.OS === 'web' ? (
        <>
          <input type="file" accept="image/*" onChange={onFileChange} />
          {selectedImageBase64 ? <Text>صورة جاهزة للرفع</Text> : null}
        </>
      ) : (
        <Text style={{color:'#666',marginBottom:8}}>رفع الصور متاح على الويب الآن</Text>
      )}
      <Button title="إضافة متجر" onPress={addShop} />

      <View style={{height:12}} />

      <Text style={{marginTop:12,fontWeight:'700'}}>إضافة منتج جديد (سيضاف لأول متجر افتراضي)</Text>
      <TextInput placeholder="اسم المنتج" value={productName} onChangeText={setProductName} style={styles.input} />
      <TextInput placeholder="سعر المنتج" value={productPrice} onChangeText={setProductPrice} keyboardType="numeric" style={styles.input} />
      <Button title="إضافة منتج" onPress={addProduct} />

      <View style={{height:12}} />

      <Text style={{marginTop:12,fontWeight:'700'}}>المتاجر ({data.shops ? data.shops.length : 0})</Text>
      <FlatList data={data.shops} keyExtractor={i=>i.id} renderItem={({item})=>(
        <View style={styles.row}>
          <Text>{item.name}</Text>
          <TouchableOpacity onPress={()=>removeShop(item.id)}><Text style={{color:'red'}}>حذف</Text></TouchableOpacity>
        </View>
      )} />

      <Text style={{marginTop:12,fontWeight:'700'}}>المنتجات ({data.products ? data.products.length : 0})</Text>
      <FlatList data={data.products} keyExtractor={i=>i.id} renderItem={({item})=>(
        <View style={styles.row}>
          <Text>{item.name} - {item.price} $</Text>
          <TouchableOpacity onPress={()=>removeProduct(item.id)}><Text style={{color:'red'}}>حذف</Text></TouchableOpacity>
        </View>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  center:{ flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title:{ fontSize:20, fontWeight:'700', marginBottom:12 },
  input:{ borderWidth:1, borderColor:'#ddd', padding:8, marginVertical:8, borderRadius:6, width: '100%' },
  row:{ flexDirection:'row', justifyContent:'space-between', padding:8, borderBottomWidth:1, borderColor:'#eee' }
});
