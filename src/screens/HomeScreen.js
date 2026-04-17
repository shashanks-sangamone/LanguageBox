import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '../constants';
import { AuthContext } from '../context/AuthContext';
import { listApi, wordApi, displayApi } from '../services/api';

export default function HomeScreen({ navigation, route }) {
  const { user, token, logout } = useContext(AuthContext);
  const userId = user?.id || route?.params?.id || 1;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [allWords, setAllWords] = useState([]);
  const [filteredWords, setFilteredWords] = useState([]);
  const [customLists, setCustomLists] = useState([]);
  const [selectedLength, setSelectedLength] = useState(3);
  const [selectedAlpha, setSelectedAlpha] = useState('a');
  const [customWord, setCustomWord] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [bleConnected, setBleConnected] = useState(false);

  const alphabets = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const numbers = Array.from({ length: 19 }, (_, i) => i + 2);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [wordsRes, listsRes] = await Promise.all([
        wordApi.getAll(),
        listApi.getAll(token),
      ]);

      if (Array.isArray(wordsRes)) {
        setAllWords(wordsRes);
        setFilteredWords(wordsRes.slice(0, 50));
      }
      if (listsRes.lists) {
        setCustomLists(listsRes.lists);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleSendWord = async (word) => {
    try {
      await displayApi.sendWord({ deviceId: 1, word }, token);
      Alert.alert('Success', `Sent "${word}" to device`);
    } catch (error) {
      console.error('Error sending word:', error);
      Alert.alert('Info', `Word: ${word}`);
    }
  };

  const filterByLengthAndAlpha = async () => {
    setIsLoading(true);
    try {
      const result = await wordApi.getByLenAndAlpha(selectedLength, selectedAlpha);
      setFilteredWords(result);
    } catch (error) {
      const filtered = allWords.filter(word =>
        word.length === selectedLength &&
        word.toLowerCase().startsWith(selectedAlpha)
      );
      setFilteredWords(filtered);
    }
    setIsLoading(false);
  };

  const deleteList = async (listId) => {
    try {
      await listApi.delete(listId, token);
      setCustomLists(customLists.filter(l => l.id !== listId));
      Alert.alert('Success', 'List deleted');
    } catch (error) {
      console.error('Error deleting list:', error);
    }
  };

  const renderAllWords = () => (
    <FlatList
      data={allWords}
      keyExtractor={(item, index) => index.toString()}
      numColumns={4}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.wordChip}
          onPress={() => handleSendWord(item)}
        >
          <Text style={styles.wordText}>{item}</Text>
        </TouchableOpacity>
      )}
      contentContainerStyle={styles.wordGrid}
    />
  );

  const renderSorted = () => (
    <View style={styles.sortedContainer}>
      <View style={styles.filterRow}>
        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Length:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {numbers.map(num => (
              <TouchableOpacity
                key={num}
                style={[
                  styles.filterChip,
                  selectedLength === num && styles.filterChipActive
                ]}
                onPress={() => setSelectedLength(num)}
              >
                <Text style={[
                  styles.filterChipText,
                  selectedLength === num && styles.filterChipTextActive
                ]}>{num}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.pickerContainer}>
          <Text style={styles.pickerLabel}>Letter:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {alphabets.map(alpha => (
              <TouchableOpacity
                key={alpha}
                style={[
                  styles.filterChip,
                  selectedAlpha === alpha && styles.filterChipActive
                ]}
                onPress={() => setSelectedAlpha(alpha)}
              >
                <Text style={[
                  styles.filterChipText,
                  selectedAlpha === alpha && styles.filterChipTextActive
                ]}>{alpha.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <TouchableOpacity style={styles.applyButton} onPress={filterByLengthAndAlpha}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : (
        <ScrollView>
          <View style={styles.wordGrid}>
            {filteredWords.map((word, index) => (
              <TouchableOpacity
                key={index}
                style={styles.wordChip}
                onPress={() => handleSendWord(word)}
              >
                <Text style={styles.wordText}>{word}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );

  const renderCustomLists = () => (
    <FlatList
      data={customLists}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.listItem}
          onPress={() => navigation.navigate('PlayScreen', {
            userId,
            fileName: item.filename,
            listName: item.list_name
          })}
          onLongPress={() => {
            Alert.alert(
              'Delete List',
              'Are you sure?',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => deleteList(item.id) }
              ]
            );
          }}
        >
          <View>
            <Text style={styles.listName}>{item.list_name}</Text>
            <Text style={styles.listFilename}>File: {item.filename}</Text>
          </View>
          <Text style={styles.listArrow}>→</Text>
        </TouchableOpacity>
      )}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No custom lists yet</Text>
        </View>
      }
    />
  );

  const renderAddList = () => {
    const [listName, setListName] = useState('');
    const [words, setWords] = useState([]);

    const addWord = () => {
      if (customWord.trim()) {
        setWords([...words, customWord.trim().toUpperCase()]);
        setCustomWord('');
      }
    };

    const createList = async () => {
      if (!listName.trim() || words.length === 0) {
        Alert.alert('Error', 'Please enter list name and add words');
        return;
      }

      try {
        const filename = `${listName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
        await listApi.create({
          listName: listName.trim(),
          filename,
          words
        }, token);

        Alert.alert('Success', 'List created!');
        setListName('');
        setWords([]);
        loadData();
      } catch (error) {
        console.error('Error creating list:', error);
        Alert.alert('Error', 'Failed to create list');
      }
    };

    return (
      <ScrollView style={styles.createListContainer}>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>List Name</Text>
          <TextInput
            style={styles.input}
            value={listName}
            onChangeText={setListName}
            placeholder="Enter list name"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Add Words</Text>
          <View style={styles.addWordRow}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              value={customWord}
              onChangeText={setCustomWord}
              placeholder="Enter word"
              autoCapitalize="characters"
            />
            <TouchableOpacity style={styles.addButton} onPress={addWord}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.wordsPreview}>
          <Text style={styles.inputLabel}>Words ({words.length})</Text>
          <View style={styles.wordGrid}>
            {words.map((word, index) => (
              <TouchableOpacity
                key={index}
                style={styles.wordChip}
                onPress={() => setWords(words.filter((_, i) => i !== index))}
              >
                <Text style={styles.wordText}>{word} ×</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.createButton} onPress={createList}>
          <Text style={styles.createButtonText}>Create List</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Language Box</Text>
        <TouchableOpacity onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {currentSlide === 0 && renderAllWords()}
        {currentSlide === 1 && renderSorted()}
        {currentSlide === 2 && renderCustomLists()}
        {currentSlide === 3 && renderAddList()}
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={[styles.navItem, currentSlide === 0 && styles.navItemActive]}
          onPress={() => setCurrentSlide(0)}
        >
          <Text style={[styles.navText, currentSlide === 0 && styles.navTextActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navItem, currentSlide === 1 && styles.navItemActive]}
          onPress={() => setCurrentSlide(1)}
        >
          <Text style={[styles.navText, currentSlide === 1 && styles.navTextActive]}>Sorted</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navItem, currentSlide === 2 && styles.navItemActive]}
          onPress={() => setCurrentSlide(2)}
        >
          <Text style={[styles.navText, currentSlide === 2 && styles.navTextActive]}>Custom</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navItem, currentSlide === 3 && styles.navItemActive]}
          onPress={() => setCurrentSlide(3)}
        >
          <Text style={[styles.navText, currentSlide === 3 && styles.navTextActive]}>Add List</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.bleButton}
        onPress={() => {
          setBleConnected(!bleConnected);
          Alert.alert('Bluetooth', bleConnected ? 'Disconnected' : 'Scanning for devices...');
        }}
      >
        <Text style={styles.bleText}>{bleConnected ? '🔵 Connected' : '📡 Connect'}</Text>
      </TouchableOpacity>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  wordGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  wordChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    margin: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  wordText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },
  sortedContainer: {
    flex: 1,
  },
  filterRow: {
    marginBottom: 16,
  },
  pickerContainer: {
    marginBottom: 12,
  },
  pickerLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  filterChip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    color: COLORS.text,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  applyButton: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
  },
  listName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  listFilename: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  listArrow: {
    fontSize: 20,
    color: COLORS.textLight,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    color: COLORS.textLight,
    fontSize: 16,
  },
  createListContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  addWordRow: {
    flexDirection: 'row',
    gap: 8,
  },
  addButton: {
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  wordsPreview: {
    marginTop: 16,
  },
  createButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  navItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  navItemActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  navText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  navTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  bleButton: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  bleText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },
});
