// app/record.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { Audio as AudioAV } from 'expo-av'; // ✅ expo-av（録音用）
import { Audio as AudioNew } from 'expo-audio'; // ✅ expo-audio（将来再生などに使える）

export default function RecordScreen() {
  const router = useRouter();
  const [recording, setRecording] = useState<AudioAV.Recording | null>(null);
  const [uri, setUri] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.3, duration: 600, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1.0, duration: 600, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const { status } = await AudioAV.requestPermissionsAsync();
      if (status !== 'granted') {
        console.warn('Microphone permission not granted');
        return;
      }

      await AudioAV.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const newRecording = new AudioAV.Recording();
      await newRecording.prepareToRecordAsync(AudioAV.RecordingOptionsPresets.HIGH_QUALITY);
      await newRecording.startAsync();

      setRecording(newRecording);
      setIsRecording(true);
      console.log('Recording started');
    } catch (err) {
      console.error('Recording start failed:', err);
    }
  };

  const stopRecording = async () => {
    try {
      if (!recording) return;
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setUri(uri);
      setRecording(null);
      setIsRecording(false);
      console.log('Recording saved to', uri);
    } catch (err) {
      console.error('Stop recording failed:', err);
    }
  };

  const toggleRecording = () => {
    if (isRecording) stopRecording();
    else startRecording();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← 戻る</Text>
      </TouchableOpacity>

      {isRecording && (
        <Animated.View
          style={[styles.pulseCircle, { transform: [{ scale: pulseAnim }] }]}
        />
      )}

      <TouchableOpacity
        style={[styles.recordButton, isRecording && styles.recording]}
        onPress={toggleRecording}
      >
        <Text style={styles.recordText}>{isRecording ? '停止' : '録音'}</Text>
      </TouchableOpacity>

      {uri && <Text style={styles.uriText}>保存先: {uri}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaf0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
  },
  backText: {
    fontSize: 18,
    color: '#007AFF',
  },
  pulseCircle: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,0,0,0.3)',
  },
  recordButton: {
    position: 'absolute',
    bottom: 80,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF6347',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recording: {
    backgroundColor: '#DC143C',
  },
  recordText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  uriText: {
    position: 'absolute',
    bottom: 30,
    fontSize: 14,
    color: '#555',
  },
});
