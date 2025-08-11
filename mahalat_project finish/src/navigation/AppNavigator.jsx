import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen.jsx';
import ShopsScreen from '../screens/ShopsScreen.jsx';
import ShopProductsScreen from '../screens/ShopProductsScreen.jsx';
import ProductDetails from '../screens/ProductDetails.jsx';
import CartScreen from '../screens/CartScreen.jsx';
import AdminScreen from '../screens/AdminScreen.jsx';

const Stack = createNativeStackNavigator();

export default function AppNavigator(){
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{headerShown:false}}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Shops" component={ShopsScreen} />
        <Stack.Screen name="ShopProducts" component={ShopProductsScreen} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Admin" component={AdminScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
