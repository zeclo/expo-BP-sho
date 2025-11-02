// app/photoManager.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Modal,
  Dimensions,
} from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const numColumns = 3; // タイル列数
const tileSize = width / numColumns;

export default function PhotoManager() {
  const router = useRouter();
  const [photos, setPhotos] = useState<string[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // 内部保存フォルダの画像を読み込む
  const loadPhotos = async () => {
    try {
      const files = await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
      const imageFiles = files.filter((f) => f.match(/\.(jpg|jpeg|png)$/i));
      const imagePaths = imageFiles.map((f) => FileSystem.documentDirectory + f);
      setPhotos(imagePaths);
      console.log('📂 内部保存画像一覧:', imagePaths);
    } catch (e) {
      console.error('❌ 画像の読み込みに失敗:', e);
    }
  };

  useEffect(() => {
    loadPhotos();
  }, []);

  return (
    <View style={styles.container}>
      {/* ヘッダー */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>＜ 戻る</Text>
        </TouchableOpacity>
        <Text style={styles.title}>写真（内部管理）</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* 画像グリッド */}
      <ScrollView contentContainerStyle={styles.grid}>
        {photos.length > 0 ? (
          photos.map((uri, index) => (
            <TouchableOpacity key={index} onPress={() => setSelectedPhoto(uri)} activeOpacity={0.8}>
              <Image source={{ uri }} style={styles.tile} />
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyBox}>
            <Text style={{ color: '#999' }}>保存された写真がありません。</Text>
          </View>
        )}
      </ScrollView>

      {/* モーダル表示 */}
      <Modal visible={!!selectedPhoto} transparent={true} animationType="fade">
        <View style={styles.modalBackground}>
          <TouchableOpacity style={styles.closeArea} onPress={() => setSelectedPhoto(null)} />
          {selectedPhoto && (
            <Image source={{ uri: selectedPhoto }} style={styles.modalImage} resizeMode="contain" />
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 0,
    margin: 0,
  },
  tile: {
    width: tileSize,
    height: tileSize,
    margin: 0,
  },
  emptyBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 300,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: '90%',
    height: '80%',
  },
  closeArea: {
    ...StyleSheet.absoluteFillObject,
  },
});
