import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { Alert, FlatList, StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger
} from 'react-native-popup-menu'

interface Device {
  id: string
  name: string
}

export default function HomeScreen() {
  const colorScheme = useColorScheme()
  const isDark = colorScheme === 'dark'

  const [devices, setDevices] = useState<Device[]>([
    { id: '1', name: 'My Phone' },
    { id: '2', name: 'Tablet' },
  ])

  const ringDevice = (device: Device) => {
    Alert.alert('Ringing', `Ringing ${device.name}`)
  }

  const addNewDevice = () => {
    Alert.alert('Add New Device', 'Pairing a new device...', [
      {
        text: 'Pair',
        onPress: () => {
          const newDevice: Device = {
            id: Date.now().toString(),
            name: `Device ${devices.length + 1}`,
          }

          setDevices([...devices, newDevice])
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ])
  }

  const menuStyles = {
    options: {
      optionsContainer: {
        padding: 6,
        borderRadius: 10,
        width: 130,
        backgroundColor: isDark ? '#1f1f1f' : '#ffffff',
        borderWidth: 1,
        borderColor: isDark ? '#333' : '#ddd',
      },
    },
    optionText: {
      color: isDark ? '#fff' : '#000',
    },
  }
  const renderDevice = ({ item }: { item: Device }) => (
    <ThemedView style={styles.deviceItem}>
      <ThemedText style={styles.deviceName}> 
        <Ionicons name='phone-portrait-outline' size={26} color={'white'}></Ionicons> 
        {item.name}
      </ThemedText>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.ringButton}
          onPress={() => ringDevice(item)}
        >
          <ThemedText style={styles.buttonText}>Ring</ThemedText>
        </TouchableOpacity>
        <Menu>
          <MenuTrigger>
            <Ionicons
              name="ellipsis-vertical"
              size={20}
              color={isDark ? '#aaa' : '#444'}
            />
          </MenuTrigger>

          <MenuOptions customStyles={menuStyles.options}>
            <MenuOption
              onSelect={() => Alert.alert('Edit Device', `Edit ${item.name}`)}
            >
              <ThemedText style={menuStyles.optionText}>Edit</ThemedText>
            </MenuOption>

            <MenuOption
              onSelect={() =>
                setDevices(devices.filter((d) => d.id !== item.id))
              }
            >
              <ThemedText style={menuStyles.optionText}>Delete</ThemedText>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>
    </ThemedView>
  )

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>My Devices</ThemedText>

      <FlatList
        data={devices}
        keyExtractor={(item) => item.id}
        renderItem={renderDevice}
        style={styles.list}
      />

      <TouchableOpacity style={styles.addButton} onPress={addNewDevice}>
        <Ionicons name="add-circle-outline" size={20} color="white" />
        <ThemedText style={styles.buttonText}> Add New Device</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 22,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    elevation: 4,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ringButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#2563EB',
  },

  menuButton: {
    marginLeft: 10,
    padding: 6,
    borderRadius: 6,
  },
  
  addButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',

    padding: 15,
    borderRadius: 12,

    backgroundColor: '#2563EB',

    marginTop: 20,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
})