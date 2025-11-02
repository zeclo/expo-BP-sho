import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  onMenuPress?: () => void;
};

export default function Header({ onMenuPress }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        height: '100%',
        paddingLeft: insets.left + 8,
        backgroundColor: 'white', // ✅ 背景を明示
        borderTopWidth: 0, // ✅ 上端の線を消す
        borderBottomWidth: 0.5, // ✅ 下端のみ薄い線を残す
        borderBottomColor: '#d0d0d0',
      }}
    >
      <TouchableOpacity onPress={onMenuPress}>
        <Ionicons name="menu" size={28} color="black" />
      </TouchableOpacity>
    </View>
  );
}
