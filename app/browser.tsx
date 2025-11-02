// app/browser.tsx
import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { WebView } from 'react-native-webview';
import { useRouter } from 'expo-router';

export default function BrowserScreen() {
  const router = useRouter();
  const webviewRef = useRef<WebView>(null);
  const [url, setUrl] = useState('https://www.google.com');
  const [inputUrl, setInputUrl] = useState(url);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  const handleGo = () => {
    let formatted = inputUrl.trim();
    if (!/^https?:\/\//i.test(formatted)) {
      formatted = 'https://' + formatted;
    }
    setUrl(formatted);
  };

  return (
    <View style={styles.container}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>＜ 戻る</Text>
        </TouchableOpacity>
        <Text style={styles.title}>ブラウザ</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* コントロールバー */}
      <View style={styles.controls}>
        <TouchableOpacity
          onPress={() => webviewRef.current?.goBack()}
          disabled={!canGoBack}
        >
          <Text style={[styles.ctrlText, { opacity: canGoBack ? 1 : 0.3 }]}>←</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => webviewRef.current?.goForward()}
          disabled={!canGoForward}
        >
          <Text style={[styles.ctrlText, { opacity: canGoForward ? 1 : 0.3 }]}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => webviewRef.current?.reload()}>
          <Text style={styles.ctrlText}>⟳</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.addressBar}
          value={inputUrl}
          onChangeText={setInputUrl}
          placeholder="URLを入力"
          placeholderTextColor="#aaa"
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={handleGo}>
          <Text style={styles.goBtn}>Go</Text>
        </TouchableOpacity>
      </View>

      {/* WebView */}
      <WebView
        ref={webviewRef}
        source={{ uri: url }}
        onNavigationStateChange={(nav) => {
          setCanGoBack(nav.canGoBack);
          setCanGoForward(nav.canGoForward);
          setInputUrl(nav.url);
        }}
        style={{ flex: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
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

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    backgroundColor: '#222',
  },
  ctrlText: { color: '#fff', fontSize: 20, marginHorizontal: 6 },
  addressBar: {
    flex: 1,
    height: 34,
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  goBtn: {
    color: '#fff',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginLeft: 6,
    fontWeight: '600',
  },
});
