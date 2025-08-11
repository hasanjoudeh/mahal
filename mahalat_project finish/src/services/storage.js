// storage.js - supports web (localStorage) and native (AsyncStorage)
let isWeb = typeof window !== 'undefined' && typeof window.document !== 'undefined';
if(isWeb){
  const KEY = 'MAHALAT_DATA_V1';
  export async function loadData(){
    try{
      const raw = window.localStorage.getItem(KEY);
      if(raw) return JSON.parse(raw);
    }catch(e){ console.warn(e); }
    const seed = require('../data/seed.json');
    window.localStorage.setItem(KEY, JSON.stringify(seed));
    return seed;
  }
  export async function saveData(obj){
    window.localStorage.setItem(KEY, JSON.stringify(obj));
  }
  export async function exportData(){ return window.localStorage.getItem(KEY); }
  export async function importData(jsonString){ window.localStorage.setItem(KEY, jsonString); }
} else {
  import AsyncStorage from '@react-native-async-storage/async-storage';
  const DATA_KEY = 'MAHALAT_DATA_V1';
  export async function loadData() {
    try {
      const json = await AsyncStorage.getItem(DATA_KEY);
      if (json) return JSON.parse(json);
    } catch(e){ console.warn(e); }
    const seed = require('../data/seed.json');
    await AsyncStorage.setItem(DATA_KEY, JSON.stringify(seed));
    return seed;
  }
  export async function saveData(obj){
    await AsyncStorage.setItem(DATA_KEY, JSON.stringify(obj));
  }
  export async function exportData(){ return await AsyncStorage.getItem(DATA_KEY); }
  export async function importData(jsonString){ await AsyncStorage.setItem(DATA_KEY, jsonString); }
}
