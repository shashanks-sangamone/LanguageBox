class WordList {
  final String id;
  final String userId;
  final String name;
  final List<String> words;
  final DateTime createdAt;
  final DateTime updatedAt;

  WordList({
    required this.id,
    required this.userId,
    required this.name,
    required this.words,
    required this.createdAt,
    required this.updatedAt,
  });

  WordList copyWith({
    String? id,
    String? userId,
    String? name,
    List<String>? words,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return WordList(
      id: id ?? this.id,
      userId: userId ?? this.userId,
      name: name ?? this.name,
      words: words ?? this.words,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  int get wordCount => words.length;
}
