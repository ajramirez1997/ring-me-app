import { Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useState } from 'react';

interface Device {
  id: string;
  name: string;
}

export default function HomeScreen() {
  
  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'My Phone' },
    { id: '2', name: 'Tablet' },
  ]);

  const ringDevice = (device: Device) => {
    Alert.alert('Ringing', `Ringing ${device.name}`);
    // Here you would implement the actual ringing logic that bypasses silent mode
  };

  const addNewDevice = () => {
    // Simulate pairing process
    Alert.alert(
      'Add New Device',
      'Pairing a new device...',
      [
        {
          text: 'Pair',
          onPress: () => {
            const newDevice: Device = {
              id: Date.now().toString(),
              name: `Device ${devices.length + 1}`,
            };
            setDevices([...devices, newDevice]);
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const renderDevice = ({ item }: { item: Device }) => (
    <ThemedView style={[styles.deviceItem]}>
      <ThemedText style={styles.deviceName}>{item.name}</ThemedText>
      <TouchableOpacity style={[styles.ringButton]} onPress={() => ringDevice(item)}>
        <ThemedText style={[styles.buttonText]}>Ring</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      {/* <ThemedText type="title" style={styles.title}>Ring Me App</ThemedText>
      <ThemedText style={styles.subtitle}>Select a device to ring</ThemedText> */}
      <FlatList
        data={devices}
        keyExtractor={(item) => item.id}
        renderItem={renderDevice}
        style={styles.list}
      />
      <TouchableOpacity style={[styles.addButton]} onPress={addNewDevice}>
        <ThemedText style={[styles.buttonText]}>Add New Device</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 3,
  },
  deviceName: {
    fontSize: 18,
  },
  ringButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  addButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
