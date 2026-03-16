import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Appearance, Image, StyleSheet, Switch, useColorScheme, View } from 'react-native';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const [theme, setTheme] = useState(colorScheme === 'dark' ? 'dark' : 'light');
  const rowBackground = useThemeColor({ light: '#E5E7EB', dark: '#1F2937' }, 'background');

  const toggleTheme = (value: boolean) => {
    const newColorScheme = value ? 'dark' : 'light';
    Appearance.setColorScheme(newColorScheme);
    setTheme(newColorScheme);
  };

  const user = {
    name: 'Alfredo Ramirez Jr.',
    avatar: require('@/assets/avatars/avatar1.jpg'),
  };

  return (
    <ThemedView style={styles.container}>

      <View style={styles.userRow}>
        <Image source={user.avatar} style={styles.avatar} />
        <ThemedText style={styles.userName}>{user.name}</ThemedText>
      </View>

      <ThemedView style={[styles.row, { backgroundColor: rowBackground }]}>
        {theme === 'light' ? (
          <Ionicons name="sunny" size={24} color="#FDB813" />
        ) : (
          <Ionicons name="moon" size={24} color="#F1C40F" />
        )}

        <ThemedText style={styles.label}>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</ThemedText>

        <Switch
          value={colorScheme === 'dark'}
          onValueChange={(value) => {toggleTheme(value)}}
          trackColor={{ false: '#ccc', true: '#4F46E5' }}
          thumbColor={theme === 'dark' ? '#fff' : '#fff'}
        />

      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  label: {
    fontSize: 18,
    flex: 1,
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
});