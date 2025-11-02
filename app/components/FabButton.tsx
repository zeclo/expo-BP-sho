import React from 'react';
import { TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CM = Dimensions.get('window').height / 37.8;

export default function FabButton({ onPress }: { onPress?: () => void }) {
  const insets = useSafeAreaInsets();
  const footerHeight = 0;//CM * 4.0; // フッターの高さを想定（例：約3cm）
  const floatAboveFooter = CM * 3.0; // フッター上に1.2cm浮かせる

  const bottom = insets.bottom + footerHeight + floatAboveFooter;
  const right = CM * 1.0;

  return (
    <TouchableOpacity
      style={[styles.fab, { bottom, right }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name="add" size={36} color="white" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute', // ✅ 画面全体基準で絶対配置
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 4,
  },
});
