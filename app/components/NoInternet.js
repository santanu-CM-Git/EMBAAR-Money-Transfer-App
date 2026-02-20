import React, { useState } from 'react';
import { StyleSheet, Text, View, Modal } from 'react-native';

export default function NoInternet({ isInternetAvailable = true }) {
  const [modalVisible, setModalVisible] = useState(true);

  if (isInternetAvailable) {
    return null;
  } else {
    return (
      <>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
        >
          <View style={styles.container}>
            <View style={styles.containView}>
              <Text style={styles.titleText}>
                You are not connected
              </Text>
              <View style={styles.btnContainer}>
                {/* Add buttons or actions here if needed */}
              </View>
            </View>
          </View>
        </Modal>
      </>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: '#00000030',
  },
  containView: {
    width: '100%',
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#880808',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  btnContainer: {
    justifyContent: 'space-around',
    alignContent: 'center',
    flexDirection: 'row',
    width: '100%',
  },
});
