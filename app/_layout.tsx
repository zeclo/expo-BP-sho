import { Drawer } from 'expo-router/drawer';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';
import '../global.css';

export default function Layout() {
  return (
    <SafeAreaProvider>
      {/* 下端SafeAreaはFooterで吸収。ここは上端のみ適用 */}
      <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: 'transparent' }}>
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
          <Drawer
            screenOptions={{
              headerShown: false,
              drawerType: 'front',
              drawerStyle: { width: 240 },
              overlayColor: 'rgba(0,0,0,0.3)',
            }}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
