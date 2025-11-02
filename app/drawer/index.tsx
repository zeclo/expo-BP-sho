import React from 'react';
import { View, Text } from 'react-native';
import { Link } from 'expo-router';

export default function DrawerMenu() {
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-lg font-bold mb-4">メニュー</Text>

      <Link href="/" className="text-blue-500 text-base mb-3">🏠 ホーム</Link>
      <Link href="/settings" className="text-blue-500 text-base mb-3">⚙️ 設定</Link>
      <Link href="/about" className="text-blue-500 text-base mb-3">ℹ️ アプリ情報</Link>
    </View>
  );
}
