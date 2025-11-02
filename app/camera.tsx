// app/camera.tsx
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Switch } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system/legacy';
import * as MediaLibrary from 'expo-media-library';
import { useRouter } from 'expo-router';

export default function CameraScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaPermission, requestMediaPermission] = MediaLibrary.usePermissions();

  const cameraRef = useRef<CameraView>(null);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [saveInternal, setSaveInternal] = useState(true);
  const [saveToMedia, setSaveToMedia] = useState(false);

  // カメラ権限
  useEffect(() => {
    if (!permission?.granted) requestPermission();
  }, [permission?.granted]);

  // メディア権限
  useEffect(() => {
    if (!mediaPermission?.granted) requestMediaPermission();
  }, [mediaPermission?.granted]);

  if (!permission) {
    return <View style={styles.center}><Text>権限状態の確認中...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 12 }}>カメラへのアクセス許可が必要です。</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>許可する</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#999' }]} onPress={() => router.back()}>
          <Text style={styles.buttonText}>戻る</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 撮影
  const takePicture = async () => {
    const cam = cameraRef.current;
    if (!cam) return;
    const photo = await cam.takePictureAsync({ quality: 0.9, skipProcessing: true });
    setPhotoUri(photo.uri);
  };

  // 保存処理
  const saveAndReturn = async () => {
    if (!photoUri) return;

    try {
      const filename = photoUri.split('/').pop() || `photo_${Date.now()}.jpg`;

      // 内部保存
      if (saveInternal) {
        const newPath = `${FileSystem.documentDirectory}${filename}`;
        await FileSystem.copyAsync({ from: photoUri, to: newPath });
        console.log('💾 内部保存しました:', newPath);
      }

      // メディア保存（写真アプリに登録）
      if (saveToMedia) {
        const asset = await MediaLibrary.createAssetAsync(photoUri);
        await MediaLibrary.createAlbumAsync('MyAppPhotos', asset, false);
        console.log('📸 メディアライブラリに保存しました:', asset.uri);
      }

      router.back();
    } catch (e) {
      console.error('❌ 写真保存エラー:', e);
    }
  };

  // カメラ切替
  const toggleFacing = () => {
    setFacing((prev) => (prev === 'back' ? 'front' : 'back'));
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      {/* ヘッダー */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>＜ 戻る</Text>
        </TouchableOpacity>
        <Text style={styles.title}>カメラ</Text>
        <TouchableOpacity onPress={toggleFacing} style={styles.switchBtn}>
          <Text style={{ color: '#fff', fontSize: 14 }}>切替</Text>
        </TouchableOpacity>
      </View>

      {/* プレビュー */}
      {photoUri ? (
        <View style={{ flex: 1 }}>
          <Image source={{ uri: photoUri }} style={{ flex: 1, resizeMode: 'contain', backgroundColor: '#000' }} />

          {/* 保存オプション */}
          <View style={styles.saveOptions}>
            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>内部保存</Text>
              <Switch
                value={saveInternal}
                onValueChange={setSaveInternal}
                thumbColor={saveInternal ? '#4CAF50' : '#ccc'}
              />
            </View>
            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>メディア保存</Text>
              <Switch
                value={saveToMedia}
                onValueChange={setSaveToMedia}
                thumbColor={saveToMedia ? '#4CAF50' : '#ccc'}
              />
            </View>
          </View>

          {/* ボタン群 */}
          <View style={styles.bottomBar}>
            <TouchableOpacity style={[styles.circleBtn, { backgroundColor: '#fff' }]} onPress={() => setPhotoUri(null)}>
              <Text style={{ fontWeight: '600' }}>再撮影</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.circleBtn, { backgroundColor: '#4CAF50' }]} onPress={saveAndReturn}>
              <Text style={{ color: '#fff', fontWeight: '600' }}>決定して戻る</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <CameraView ref={cameraRef} style={{ flex: 1 }} facing={facing} enableTorch={false} />
          <View style={styles.bottomBar}>
            <TouchableOpacity onPress={takePicture} style={styles.shutterOuter} testID="shutter-button">
              <View style={styles.shutterInner} />
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  topBar: {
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
  switchBtn: { paddingVertical: 8, paddingHorizontal: 12 },
  saveOptions: {
    backgroundColor: '#222',
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  optionLabel: { color: '#fff', fontSize: 16 },
  bottomBar: {
    height: 100,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 16,
    flexDirection: 'row',
  },
  shutterOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  circleBtn: {
    minWidth: 140,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
});
