import React, { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { View, StatusBar, StyleSheet } from 'react-native';
import i18n from './i18n/config';
import AppNavigator from './navigation/AppNavigator.jsx';
import COLORS from './constants/colors';

export default function App() {
  useEffect(() => {
    // any global init if needed
  }, []);
  return (
    <I18nextProvider i18n={i18n}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <AppNavigator />
      </View>
    </I18nextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND
  }
});
