import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import FabButton from './components/FabButton';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');
const CM = height / 37.8;

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Header onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())} />
      </View>

      {/* Main */}
      <View style={styles.main}>
        <MainContent />
      </View>

      {/* Footer */}
      <Footer />

      {/* FAB */}
      <FabButton />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    height: CM * 1.4, // 高さを少し拡大
  },
  main: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
});
