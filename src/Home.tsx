import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, StatusBar, View } from 'react-native';
import { ScreenType } from './types';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import BuildDetailsScreen from './screens/BuildDetailsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('Login');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Login':
        return <LoginScreen onLogin={() => setCurrentScreen('Dashboard')} />;
      case 'Dashboard':
        return <DashboardScreen onNavigate={setCurrentScreen} />;
      case 'BuildDetails':
        return <BuildDetailsScreen onBack={() => setCurrentScreen('Dashboard')} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F6F9" />
      <View style={styles.content}>{renderScreen()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  content: {
    flex: 1,
  },
});