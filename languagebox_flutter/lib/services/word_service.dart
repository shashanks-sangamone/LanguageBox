import 'dart:io';
import 'package:http/http.dart' as http;

class WordService {
  static const String wordUrl =
      "https://raw.githubusercontent.com/dwyl/english-words/master/words_alpha.txt";

  static Future<List<String>> loadWordsFromGithub() async {
    try {
      final response = await http.get(Uri.parse(wordUrl));
      if (response.statusCode == 200) {
        final lines = response.body.split('\n');
        return lines
            .map((w) => w.trim().toUpperCase())
            .where((w) => w.isNotEmpty && w.length <= 12)
            .toList();
      }
    } catch (e) {
      print('Error loading words: $e');
    }
    return _getDefaultWords();
  }

  static List<String> _getDefaultWords() {
    return [
      'CAT',
      'DOG',
      'LION',
      'TIGER',
      'ELEPHANT',
      'APPLE',
      'BANANA',
      'ORANGE',
      'MANGO',
      'GRAPE',
      'RED',
      'BLUE',
      'GREEN',
      'YELLOW',
      'PURPLE',
      'HOUSE',
      'CAR',
      'TREE',
      'FLOWER',
      'BIRD',
      'WATER',
      'FIRE',
      'EARTH',
      'SKY',
      'SUN',
      'MOON',
      'STAR',
      'CLOUD',
      'RAIN',
      'SNOW',
      'BOOK',
      'PENCIL',
      'PAPER',
      'desk',
      'CHAIR',
      'SCHOOL',
      'TEACHER',
      'STUDENT',
      'FRIEND',
      'FAMILY',
      'HAPPY',
      'SAD',
      'ANGRY',
      'LOVE',
      'HATE',
      'HELLO',
      'GOODBYE',
      'THANKYOU',
      'PLEASE',
      'SORRY',
    ];
  }

  static List<String> getWordsByLength(List<String> allWords, int length) {
    return allWords.where((w) => w.length == length).toList();
  }

  static List<String> getWordsByAlphabet(List<String> allWords, String alpha) {
    return allWords.where((w) => w.startsWith(alpha.toUpperCase())).toList();
  }

  static List<String> filterWords({
    required List<String> allWords,
    int? length,
    String? startsWith,
    int? maxCount,
  }) {
    var words = allWords;

    if (length != null) {
      words = words.where((w) => w.length == length).toList();
    }

    if (startsWith != null && startsWith.isNotEmpty) {
      words = words
          .where((w) => w.toUpperCase().startsWith(startsWith.toUpperCase()))
          .toList();
    }

    if (maxCount != null && words.length > maxCount) {
      words = words.take(maxCount).toList();
    }

    return words;
  }
}
