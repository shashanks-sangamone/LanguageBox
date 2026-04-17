import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../core/theme.dart';
import '../services/word_service.dart';
import '../providers/providers.dart';

final wordSearchProvider = StateProvider<String>((ref) => '');

class WordSearchScreen extends ConsumerStatefulWidget {
  const WordSearchScreen({super.key});
  @override
  ConsumerState<WordSearchScreen> createState() => _WordSearchScreenState();
}

class _WordSearchScreenState extends ConsumerState<WordSearchScreen> {
  final _searchController = TextEditingController();
  List<String> _suggestions = [];
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadWords();
  }

  Future<void> _loadWords() async {
    setState(() => _isLoading = true);
    final words = await WordService.loadWordsFromGithub();
    ref.read(allWordsProvider.notifier).state = words;
    setState(() => _isLoading = false);
  }

  void _onSearchChanged(String query) {
    ref.read(wordSearchProvider.notifier).state = query;
    if (query.isEmpty) {
      setState(() => _suggestions = []);
      return;
    }
    final allWords = ref.read(allWordsProvider);
    final filtered = WordService.filterWords(
      allWords: allWords,
      startsWith: query.toUpperCase(),
      maxCount: 20,
    );
    setState(() => _suggestions = filtered);
  }

  void _addWordToList(String word) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('$word selected - add to a list from Lists screen'),
      ),
    );
    _searchController.clear();
    setState(() => _suggestions = []);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Add Words')),
      body: Column(
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            child: TextField(
              controller: _searchController,
              decoration: InputDecoration(
                hintText: 'Search words...',
                prefixIcon: const Icon(Icons.search),
                suffixIcon: _searchController.text.isNotEmpty
                    ? IconButton(
                        icon: const Icon(Icons.clear),
                        onPressed: () {
                          _searchController.clear();
                          _onSearchChanged('');
                        },
                      )
                    : null,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              onChanged: _onSearchChanged,
              textCapitalization: TextCapitalization.characters,
            ),
          ),
          if (_isLoading)
            const Expanded(
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    CircularProgressIndicator(),
                    SizedBox(height: 16),
                    Text('Loading words from GitHub...'),
                  ],
                ),
              ),
            )
          else if (_suggestions.isEmpty && _searchController.text.isNotEmpty)
            const Expanded(child: Center(child: Text('No words found')))
          else if (_suggestions.isNotEmpty)
            Expanded(
              child: ListView.builder(
                itemCount: _suggestions.length,
                itemBuilder: (context, index) {
                  final word = _suggestions[index];
                  return Card(
                    margin: const EdgeInsets.symmetric(
                      horizontal: 16,
                      vertical: 4,
                    ),
                    child: ListTile(
                      title: Text(word),
                      subtitle: Text('${word.length} letters'),
                      trailing: IconButton(
                        icon: const Icon(Icons.add_circle),
                        color: AppTheme.primaryColor,
                        onPressed: () => _addWordToList(word),
                      ),
                      onTap: () => _addWordToList(word),
                    ),
                  );
                },
              ),
            )
          else
            Expanded(
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    const Icon(
                      Icons.search,
                      size: 64,
                      color: AppTheme.textSecondary,
                    ),
                    const SizedBox(height: 16),
                    const Text(
                      'Type to search words',
                      style: TextStyle(color: AppTheme.textSecondary),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      '${ref.watch(allWordsProvider).length} words available',
                      style: const TextStyle(
                        color: AppTheme.textSecondary,
                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}
