import React from 'react';
import { View, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CM = Dimensions.get('window').height / 37.8; // 1cm ≒ dp

export default function Footer() {
  const insets = useSafeAreaInsets();
  const baseHeight = CM * 0.7;
  const footerHeight = baseHeight + insets.bottom;

  return (
    <View
      style={{
        backgroundColor: 'white', //#C1E1C1 パステルグリーン
        height: footerHeight,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        
        // 影（iOS用）
        shadowColor: 'gray',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        
      }}
    >
      {/* 内側アイコン群（上に微調整） */}
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <TouchableOpacity>
          <Ionicons name="list" size={35} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="add-circle" size={45} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="settings" size={35} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
