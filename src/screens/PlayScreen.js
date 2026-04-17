import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { COLORS } from '../constants';
import { AuthContext } from '../context/AuthContext';
import { listApi, displayApi } from '../services/api';

export default function PlayScreen({ navigation, route }) {
  const { userId, fileName, listName } = route.params;
  const { token } = useContext(AuthContext);

  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [intervalTime, setIntervalTime] = useState(3000);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef(null);

  useEffect(() => {
    loadWords();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const loadWords = async () => {
    try {
      const result = await listApi.getByFilename(fileName, token);
      setWords(result);
    } catch (error) {
      console.error('Error loading words:', error);
      Alert.alert('Error', 'Failed to load words');
    }
  };

  const animateWord = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const playNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      animateWord();
      if (autoPlay) {
        sendWordToDevice(words[currentIndex + 1]);
      }
    } else {
      stopPlayback();
      Alert.alert('Completed', 'Reached end of list');
    }
  };

  const playPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      animateWord();
      if (autoPlay) {
        sendWordToDevice(words[currentIndex - 1]);
      }
    }
  };

  const startPlayback = async () => {
    setIsPlaying(true);
    animateWord();

    try {
      await displayApi.start({ deviceId: 1, listName, fileName }, token);
    } catch (error) {
      console.log('Starting playback locally');
    }

    if (autoPlay) {
      timerRef.current = setInterval(playNext, intervalTime);
    }
  };

  const stopPlayback = () => {
    setIsPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    displayApi.stop({ sessionId: Date.now() }, token).catch(() => {});
  };

  const sendWordToDevice = async (word) => {
    try {
      await displayApi.sendWord({ deviceId: 1, word }, token);
    } catch (error) {
      console.log('Sending word to device');
    }
  };

  const toggleAutoPlay = () => {
    if (!autoPlay) {
      setAutoPlay(true);
      if (!isPlaying) {
        startPlayback();
      } else {
        timerRef.current = setInterval(playNext, intervalTime);
      }
    } else {
      setAutoPlay(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const speakWord = (word) => {
    // TTS would be implemented here
    Alert.alert('Speak', `Speaking: ${word}`);
  };

  const renderWord = () => (
    <Animated.View style={[styles.wordDisplay, { opacity: fadeAnim }]}>
      <Text style={styles.currentWord}>
        {words[currentIndex] || ''}
      </Text>
      <Text style={styles.wordCount}>
        {currentIndex + 1} / {words.length}
      </Text>
    </Animated.View>
  );

  const renderControls = () => (
    <View style={styles.controls}>
      <TouchableOpacity
        style={styles.controlButton}
        onPress={playPrev}
        disabled={currentIndex === 0}
      >
        <Text style={styles.controlButtonText}>◀ Prev</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.controlButton, styles.speakButton]}
        onPress={() => speakWord(words[currentIndex])}
      >
        <Text style={styles.controlButtonText}>🔊 Speak</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.controlButton}
        onPress={playNext}
        disabled={currentIndex >= words.length - 1}
      >
        <Text style={styles.controlButtonText}>Next ▶</Text>
      </TouchableOpacity>
    </View>
  );

  const renderSettings = () => (
    <View style={styles.settings}>
      <TouchableOpacity
        style={[styles.toggleButton, autoPlay && styles.toggleButtonActive]}
        onPress={toggleAutoPlay}
      >
        <Text style={[styles.toggleText, autoPlay && styles.toggleTextActive]}>
          Auto: {autoPlay ? 'ON' : 'OFF'}
        </Text>
      </TouchableOpacity>

      <View style={styles.intervalContainer}>
        <Text style={styles.intervalLabel}>Interval:</Text>
        <TextInput
          style={styles.intervalInput}
          value={String(intervalTime / 1000)}
          onChangeText={(text) => setIntervalTime(parseInt(text || '3') * 1000)}
          keyboardType="numeric"
        />
        <Text style={styles.intervalLabel}>sec</Text>
      </View>
    </View>
  );

  const renderWordList = () => (
    <View style={styles.wordListContainer}>
      <Text style={styles.wordListTitle}>Word List: {listName}</Text>
      <FlatList
        data={words}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={[
              styles.wordListItem,
              index === currentIndex && styles.wordListItemActive
            ]}
            onPress={() => {
              setCurrentIndex(index);
              animateWord();
            }}
          >
            <Text style={[
              styles.wordListText,
              index === currentIndex && styles.wordListTextActive
            ]}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{listName || 'Play'}</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.content}>
        {renderWord()}
        {renderControls()}
        {renderSettings()}

        {isPlaying ? (
          <TouchableOpacity style={styles.stopButton} onPress={stopPlayback}>
            <Text style={styles.stopButtonText}>■ Stop</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.playButton} onPress={startPlayback}>
            <Text style={styles.playButtonText}>▶ Play</Text>
          </TouchableOpacity>
        )}

        {renderWordList()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 40,
    backgroundColor: COLORS.primary,
  },
  backButton: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  wordDisplay: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  currentWord: {
    fontSize: 56,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  wordCount: {
    fontSize: 16,
    color: COLORS.textLight,
    marginTop: 10,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  controlButton: {
    flex: 1,
    backgroundColor: COLORS.textLight,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  speakButton: {
    backgroundColor: COLORS.secondary,
  },
  controlButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  settings: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  toggleButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  toggleButtonActive: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  toggleText: {
    color: COLORS.text,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#FFFFFF',
  },
  intervalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  intervalLabel: {
    color: COLORS.text,
    marginHorizontal: 8,
  },
  intervalInput: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 8,
    width: 50,
    textAlign: 'center',
  },
  playButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  stopButton: {
    backgroundColor: COLORS.error,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  stopButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  wordListContainer: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
  },
  wordListTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  wordListItem: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 4,
    borderRadius: 8,
    backgroundColor: COLORS.background,
  },
  wordListItemActive: {
    backgroundColor: COLORS.primary,
  },
  wordListText: {
    fontSize: 14,
    color: COLORS.text,
  },
  wordListTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
