class Validators {
  static String? validateEmail(String? value) {
    if (value == null || value.isEmpty) return 'Email required';
    if (!RegExp(r'^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$').hasMatch(value)) {
      return 'Enter valid email';
    }
    return null;
  }

  static String? validatePassword(String? value) {
    if (value == null || value.isEmpty) return 'Password required';
    if (value.length < 6) return 'At least 6 characters';
    return null;
  }

  static String? validateName(String? value) {
    if (value == null || value.isEmpty) return 'Name required';
    if (value.length < 2) return 'At least 2 characters';
    return null;
  }

  static String? validateWord(String? value) {
    if (value == null || value.isEmpty) return 'Word required';
    if (value.length > 12) return 'Max 12 characters';
    return null;
  }
}
