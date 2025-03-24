import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal } from 'react-native';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

const OfflinePopup: React.FC = () => {
  const [isConnected, setIsConnected] = useState<boolean>(true); // Assume the user is initially connected

  // Subscribe to network status changes
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setIsConnected(state.isConnected ?? true); // Default to true if undefined
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  // If connected, don't show the popup
  if (isConnected) {
    return null;
  }

  // Show the popup when offline
  return (
    <Modal
      transparent={true}
      visible={!isConnected}
      animationType="slide"
      onRequestClose={() => {}}
    >
      <View style={styles.modalContainer}>
        <View style={styles.popup}>
          <Text style={styles.popupText}>No Internet Connection</Text>
          <Text style={styles.popupSubText}>Please check your network settings.</Text>
        </View>
      </View>
    </Modal>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  popup: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },
  popupText: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
  },
  popupSubText: {
    fontSize: 14,
    color: 'gray',
    marginTop: 10,
  },
});

export default OfflinePopup;