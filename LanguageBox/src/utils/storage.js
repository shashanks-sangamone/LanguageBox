import AsyncStorage from '@react-native-async-storage/async-storage';

export const Storage = {
  async setToken(token) {
    try {
      await AsyncStorage.setItem('token', token);
    } catch (error) {
      console.error('Error storing token:', error);
    }
  },

  async getToken() {
    try {
      return await AsyncStorage.getItem('token');
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  },

  async removeToken() {
    try {
      await AsyncStorage.removeItem('token');
    } catch (error) {
      console.error('Error removing token:', error);
    }
  },

  async setUser(userData) {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error('Error storing user:', error);
    }
  },

  async getUser() {
    try {
      const userData = await AsyncStorage.getItem('user');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  async setDeviceId(deviceId) {
    try {
      await AsyncStorage.setItem('deviceId', deviceId);
    } catch (error) {
      console.error('Error storing deviceId:', error);
    }
  },

  async getDeviceId() {
    try {
      return await AsyncStorage.getItem('deviceId');
    } catch (error) {
      console.error('Error getting deviceId:', error);
      return null;
    }
  },

  async clear() {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};
