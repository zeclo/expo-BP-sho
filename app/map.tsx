// app/map.tsx
import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Pressable,
  Platform,
} from 'react-native';
import MapView, { Marker, Region, MapPressEvent } from 'react-native-maps';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';

export default function MapScreen() {
  const router = useRouter();
  const [region, setRegion] = useState<Region | null>(null);
  const [address, setAddress] = useState('');
  const mapRef = useRef<MapView>(null);

  // 初期位置設定
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('位置情報が許可されませんでした', '東京タワーを表示します。');
        setRegion({
          latitude: 35.6586,
          longitude: 139.7454,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
        // 東京タワーの住所も表示
        updateAddress(35.6586, 139.7454);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      updateAddress(loc.coords.latitude, loc.coords.longitude);
    })();
  }, []);

  // 住所取得関数（重複除去・欠損補完対応）
  const updateAddress = async (latitude: number, longitude: number) => {
    try {
      const results = await Location.reverseGeocodeAsync({ latitude, longitude });

      if (results.length > 0) {
        const addr = results[0];
        const postal = addr.postalCode ? `〒${addr.postalCode}` : '';

        // street と name が重複する場合は street を省略
        const streetPart =
          addr.name && addr.street && addr.name.includes(addr.street)
            ? ''
            : addr.street || '';

        const parts = [
          addr.region,
          addr.city,
          addr.subregion,
          streetPart,
          addr.name,
        ].filter(Boolean);

        const fullAddress = `${postal} ${parts.join('')}`.trim();
        setAddress(fullAddress || '住所を取得できません');
      } else {
        setAddress('住所を取得できません');
      }
    } catch (e) {
      console.error('住所取得エラー:', e);
      setAddress('住所を取得できません');
    }
  };

  // シングルタップで移動＆住所更新
  const handleMapPress = (e: MapPressEvent) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    mapRef.current?.animateToRegion({
      latitude,
      longitude,
      latitudeDelta: region?.latitudeDelta ?? 0.01,
      longitudeDelta: region?.longitudeDelta ?? 0.01,
    });
    setRegion((prev) =>
      prev
        ? { ...prev, latitude, longitude }
        : { latitude, longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 }
    );
    updateAddress(latitude, longitude); // ✅ タップ時に即住所更新
  };

  // 中心座標変更時にも自動住所更新
  const handleRegionChangeComplete = (rgn: Region) => {
    setRegion(rgn);
    updateAddress(rgn.latitude, rgn.longitude);
  };

  // 住所コピー機能
  const handleCopyAddress = async () => {
    if (!address) return;
    await Clipboard.setStringAsync(address);
    Alert.alert('コピーしました', '住所をクリップボードにコピーしました。');
  };

  if (!region) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#666' }}>地図を読み込み中...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>＜ 戻る</Text>
        </TouchableOpacity>
        <Text style={styles.title}>地図</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* 地図本体 */}
      <Pressable style={{ flex: 1 }}>
        <MapView
          ref={mapRef}
          style={{ flex: 1 }}
          initialRegion={region}
          onRegionChangeComplete={handleRegionChangeComplete}
          showsUserLocation={true}
          onPress={handleMapPress}
        >
          <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />
        </MapView>
      </Pressable>

      {/* フッター */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={handleCopyAddress}>
          <Text style={styles.buttonText}>住所コピー</Text>
        </TouchableOpacity>
        <Text selectable={true} style={styles.addressText} numberOfLines={2}>
          {address || '住所がここに表示されます'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    height: 56,
    backgroundColor: '#111',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  backBtn: { paddingVertical: 8, paddingHorizontal: 12 },
  backText: { color: '#fff', fontSize: 16 },
  title: { color: '#fff', fontSize: 18, fontWeight: '600' },
  footer: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: Platform.OS === 'ios' ? 20 : 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    padding: 10,
    borderRadius: 12,
    opacity: 0.95,
  },
  button: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 8,
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  addressText: {
    flex: 1,
    color: '#fff',
    backgroundColor: '#222',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    fontSize: 14,
  },
});
