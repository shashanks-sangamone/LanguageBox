import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import { COLORS } from '../constants';
import { AuthContext } from '../context/AuthContext';
import { listApi, displayApi, historyApi } from '../services/api';

export default function DisplayControlScreen({ navigation, route }) {
  const { device } = route.params || {};
  const { token } = useContext(AuthContext);
  const [lists, setLists] = useState([]);
  const [selectedList, setSelectedList] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef(null);

  useEffect(() => {
    loadLists();
    return () => clearTimer();
  }, []);

  const loadLists = async () => {
    try {
      const response = await listApi.getAll(token);
      if (response.lists) {
        setLists(response.lists);
      }
    } catch (error) {
      console.error('Error loading lists:', error);
    }
  };

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const startClass = async (list) => {
    if (!device) {
      Alert.alert('Error', 'No device selected');
      return;
    }

    setSelectedList(list);
    setCurrentIndex(0);
    setIsPlaying(true);

    try {
      const startRes = await displayApi.start(
        {
          deviceId: device.deviceId,
          listId: list._id,
          listName: list.name,
          ttsEnabled,
        },
        token
      );

      if (startRes.sessionId) {
        setSessionId(startRes.sessionId);
      }

      displayWord(list.words[0].word);
      startWordCycle(list);
    } catch (error) {
      console.error('Error starting class:', error);
      Alert.alert('Error', 'Failed to start class');
    }
  };

  const startWordCycle = (list) => {
    clearTimer();
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (next >= list.words.length) {
          stopClass();
          return prev;
        }
        displayWord(list.words[next].word);
        return next;
      });
    }, 3000);
  };

  const displayWord = async (word) => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    if (ttsEnabled) {
      speakWord(word);
    }

    if (device) {
      try {
        await displayApi.sendWord(
          { deviceId: device.deviceId, word, ttsEnabled },
          token
        );
      } catch (error) {
        console.error('Error sending word:', error);
      }
    }
  };

  const speakWord = (word) => {
    // TTS would be implemented here
    console.log('TTS:', word);
  };

  const nextWord = () => {
    if (selectedList && currentIndex < selectedList.words.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      displayWord(selectedList.words[next].word);
    }
  };

  const prevWord = () => {
    if (selectedList && currentIndex > 0) {
      const prev = currentIndex - 1;
      setCurrentIndex(prev);
      displayWord(selectedList.words[prev].word);
    }
  };

  const stopClass = async () => {
    clearTimer();
    setIsPlaying(false);

    if (sessionId) {
      try {
        await displayApi.stop({ sessionId, duration: currentIndex * 3 }, token);
      } catch (error) {
        console.error('Error stopping class:', error);
      }
    }
  };

  const speakCurrent = () => {
    if (selectedList) {
      speakWord(selectedList.words[currentIndex].word);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>{device?.deviceId || 'Display Control'}</Text>
        <Text style={styles.subtitle}>{device?.name || 'Select a list to display'}</Text>
      </View>

      <View style={styles.content}>
        {isPlaying && selectedList && (
          <Animated.View style={[styles.displayArea, { opacity: fadeAnim }]}>
            <Text style={styles.currentWord}>
              {selectedList.words[currentIndex]?.word || ''}
            </Text>
            <Text style={styles.wordCount}>
              {currentIndex + 1} / {selectedList.words.length}
            </Text>
          </Animated.View>
        )}

        <View style={styles.controls}>
          <TouchableOpacity
            style={[styles.controlButton, styles.prevButton]}
            onPress={prevWord}
            disabled={!isPlaying || currentIndex === 0}
          >
            <Text style={styles.controlButtonText}>◀ Prev</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.speakButton]}
            onPress={speakCurrent}
            disabled={!selectedList}
          >
            <Text style={styles.controlButtonText}>🔊 Speak</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.nextButton]}
            onPress={nextWord}
            disabled={!isPlaying || currentIndex >= selectedList?.words.length - 1}
          >
            <Text style={styles.controlButtonText}>Next ▶</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Text-to-Speech</Text>
          <TouchableOpacity
            style={[styles.toggle, ttsEnabled && styles.toggleActive]}
            onPress={() => setTtsEnabled(!ttsEnabled)}
          >
            <Text style={styles.toggleText}>{ttsEnabled ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>

        {isPlaying ? (
          <TouchableOpacity style={styles.stopButton} onPress={stopClass}>
            <Text style={styles.stopButtonText}>Stop Class</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.listsSection}>
            <Text style={styles.sectionTitle}>Select a List to Display</Text>
            {lists.map((list) => (
              <TouchableOpacity
                key={list._id}
                style={styles.listItem}
                onPress={() => startClass(list)}
              >
                <Text style={styles.listName}>{list.name}</Text>
                <Text style={styles.listInfo}>{list.words?.length || 0} words</Text>
              </TouchableOpacity>
            ))}
            {lists.length === 0 && (
              <Text style={styles.emptyText}>No lists available</Text>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: COLORS.primary,
  },
  backButton: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  displayArea: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  currentWord: {
    fontSize: 48,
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
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  prevButton: {
    backgroundColor: COLORS.textLight,
  },
  speakButton: {
    backgroundColor: COLORS.secondary,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
  },
  controlButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  toggle: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.textLight,
  },
  toggleActive: {
    backgroundColor: COLORS.success,
  },
  toggleText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  stopButton: {
    backgroundColor: COLORS.error,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  stopButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  listsSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  listItem: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  listInfo: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  emptyText: {
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: 20,
  },
});
