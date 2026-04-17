import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../core/theme.dart';

class HistoryScreen extends StatefulWidget {
  const HistoryScreen({super.key});
  @override
  State<HistoryScreen> createState() => _HistoryScreenState();
}

class _HistoryScreenState extends State<HistoryScreen> {
  final _sampleHistory = [
    {
      'listName': 'Animals',
      'wordsDisplayed': 5,
      'wordsShown': ['CAT', 'DOG', 'LION', 'TIGER', 'ELEPHANT'],
      'startTime': DateTime.now().subtract(const Duration(days: 1, hours: 2)),
      'endTime': DateTime.now().subtract(
        const Duration(days: 1, hours: 1, minutes: 40),
      ),
      'language': 'English',
    },
    {
      'listName': 'Food Items',
      'wordsDisplayed': 3,
      'wordsShown': ['APPLE', 'BANANA', 'RICE'],
      'startTime': DateTime.now().subtract(const Duration(days: 3)),
      'endTime': DateTime.now()
          .subtract(const Duration(days: 3))
          .add(const Duration(minutes: 25)),
      'language': 'English',
    },
  ];

  @override
  Widget build(BuildContext context) {
    final dateFormat = DateFormat('MMM dd, yyyy');
    final timeFormat = DateFormat('hh:mm a');

    return Scaffold(
      appBar: AppBar(title: const Text('Class History')),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: _sampleHistory.length,
        itemBuilder: (context, index) {
          final item = _sampleHistory[index];
          final duration = (item['endTime'] as DateTime).difference(
            item['startTime'] as DateTime,
          );
          final minutes = duration.inMinutes;
          final seconds = duration.inSeconds % 60;

          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Icon(Icons.list_alt, color: AppTheme.primaryColor),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          item['listName'] as String,
                          style: const TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                      Chip(
                        label: Text(item['language'] as String),
                        backgroundColor: AppTheme.primaryColor.withValues(
                          alpha: 0.1,
                        ),
                        labelStyle: const TextStyle(
                          color: AppTheme.primaryColor,
                          fontSize: 12,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      const Icon(
                        Icons.calendar_today,
                        size: 16,
                        color: AppTheme.textSecondary,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        dateFormat.format(item['startTime'] as DateTime),
                        style: const TextStyle(color: AppTheme.textSecondary),
                      ),
                      const SizedBox(width: 16),
                      const Icon(
                        Icons.access_time,
                        size: 16,
                        color: AppTheme.textSecondary,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        '${timeFormat.format(item['startTime'] as DateTime)} - ${timeFormat.format(item['endTime'] as DateTime)}',
                        style: const TextStyle(color: AppTheme.textSecondary),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      const Icon(
                        Icons.text_fields,
                        size: 16,
                        color: AppTheme.textSecondary,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        '${item['wordsDisplayed']} words',
                        style: const TextStyle(color: AppTheme.textSecondary),
                      ),
                      const SizedBox(width: 16),
                      const Icon(
                        Icons.timer,
                        size: 16,
                        color: AppTheme.textSecondary,
                      ),
                      const SizedBox(width: 4),
                      Text(
                        '${minutes}m ${seconds}s',
                        style: const TextStyle(color: AppTheme.textSecondary),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
