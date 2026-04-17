class AppConstants {
  static const String appName = 'LanguageBox';
  static const String appVersion = '1.0.0';

  static const String baseUrl = 'http://10.243.230.230:5000/api';
  static const int defaultTimeout = 30000;

  static const int maxListsPerTeacher = 100;
  static const int maxWordsPerList = 100;
  static const int maxDisplayLength = 12;

  static const List<String> supportedLanguages = [
    'English',
    'German',
    'French',
    'Spanish',
    'Italian',
    'Portuguese',
    'Hindi',
    'Tamil',
    'Telugu',
    'Kannada',
    'Malayalam',
    'Bengali',
  ];

  static const Map<String, String> languageMap = {
    'English': 'en-US',
    'German': 'de-DE',
    'French': 'fr-FR',
    'Spanish': 'es-ES',
    'Italian': 'it-IT',
    'Portuguese': 'pt-PT',
    'Hindi': 'hi-IN',
    'Tamil': 'ta-IN',
    'Telugu': 'te-IN',
    'Kannada': 'kn-IN',
    'Malayalam': 'ml-IN',
    'Bengali': 'bn-IN',
  };

  static const List<Map<String, dynamic>> subscriptionPlans = [
    {'name': '1 Year', 'duration': 365, 'price': 999},
    {'name': '3 Years', 'duration': 1095, 'price': 2499},
  ];

  static const List<String> countries = [
    'IND',
    'USA',
    'GBR',
    'DEU',
    'FRA',
    'ESP',
    'ITA',
    'PRT',
    'AUS',
    'CAN',
  ];
}
