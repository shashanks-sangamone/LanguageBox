import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/word_list_model.dart';

final selectedListProvider = StateProvider<WordList?>((ref) => null);

final allWordsProvider = StateProvider<List<String>>((ref) => []);
