import React from 'react';
import { View, TouchableOpacity, Text, Dimensions, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');
const CM = height / 37.8;

export default function MainContent() {
  const router = useRouter();
  const gap = CM * 0.8;
  const buttonSize = (width - gap * 3) / 2;

  const features = [
    { label: 'カメラ', onPress: () => router.push('/camera') },
    { label: '写真\n（内部管理）', onPress: () => router.push('/photoManager') },
    { label: 'ブラウザ', onPress: () => router.push('/browser') },
    { label: '地図', onPress: () => router.push('/map') },
    { label: 'カメラ機能2', onPress: () => router.push('/camera2') },
    { label: '録音', onPress: () => router.push('/record') },
  ];

  const bgColor = '#e0e5ec';

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: bgColor }}
      contentContainerStyle={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: gap,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {features.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={item.onPress}
            activeOpacity={0.7}
            style={{
              width: buttonSize,
              height: buttonSize,
              backgroundColor: bgColor,
              borderRadius: 18,
              margin: gap / 2,
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#a3b1c6',
              shadowOffset: { width: 6, height: 6 },
              shadowOpacity: 1,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: '600',
                color: '#555',
                textAlign: 'center',
                textShadowColor: '#fff',
                textShadowOffset: { width: -1, height: -1 },
                textShadowRadius: 2,
              }}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
