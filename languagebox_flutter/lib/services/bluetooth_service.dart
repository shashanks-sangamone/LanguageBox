import 'dart:async';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';

class BluetoothService {
  static BluetoothService? _instance;
  static BluetoothService get instance => _instance ??= BluetoothService._();

  BluetoothService._();

  StreamSubscription<List<ScanResult>>? _scanSubscription;
  final _devices = <BluetoothDevice>[];

  Future<bool> get isBluetoothAvailable async {
    try {
      final state = await BluetoothAdapter.state;
      return state == BluetoothAdapterState.on;
    } catch (e) {
      return false;
    }
  }

  Future<void> startScan({int duration = 5}) async {
    if (await isBluetoothAvailable) {
      await FlutterBluePlus.startScan(timeout: Duration(seconds: duration));

      _scanSubscription = FlutterBluePlus.scanResults.listen((results) {
        for (var result in results) {
          if (!_devices.any((d) => d.id == result.device.platformId)) {
            _devices.add(result.device);
          }
        }
      });
    }
  }

  Future<void> stopScan() async {
    await FlutterBluePlus.stopScan();
    await _scanSubscription?.cancel();
  }

  List<BluetoothDevice> get discoveredDevices => _devices;

  Future<bool> connect(BluetoothDevice device) async {
    try {
      await device.connect(timeout: const Duration(seconds: 10));
      return true;
    } catch (e) {
      print('Connection error: $e');
      return false;
    }
  }

  Future<void> disconnect(BluetoothDevice device) async {
    try {
      await device.disconnect();
    } catch (e) {
      print('Disconnect error: $e');
    }
  }

  Future<int?> readCharacteristic(
    BluetoothDevice device,
    Guid serviceGuid,
    Guid charGuid,
  ) async {
    try {
      final services = await device.discoverServices();
      for (var service in services) {
        if (service.uuid == serviceGuid) {
          for (var char in service.characteristics) {
            if (char.uuid == charGuid) {
              final value = await char.read();
              return value.isNotEmpty ? value[0] : null;
            }
          }
        }
      }
    } catch (e) {
      print('Read error: $e');
    }
    return null;
  }

  Future<void> writeCharacteristic(
    BluetoothDevice device,
    Guid serviceGuid,
    Guid charGuid,
    List<int> data,
  ) async {
    try {
      final services = await device.discoverServices();
      for (var service in services) {
        if (service.uuid == serviceGuid) {
          for (var char in service.characteristics) {
            if (char.uuid == charGuid) {
              await char.write(data);
              return;
            }
          }
        }
      }
    } catch (e) {
      print('Write error: $e');
    }
  }

  void dispose() {
    _scanSubscription?.cancel();
    _devices.clear();
  }
}

class BluetoothDevice {
  final String platformId;
  final String name;

  BluetoothDevice({required this.platformId, required this.name});
}

class Guid {
  final String value;
  const Guid(this.value);
}
