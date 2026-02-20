import React, { useState } from 'react';
import { StyleSheet, Text, View, Modal, ActivityIndicator,Dimensions } from 'react-native';

export default function GlobalLoading({ isLoading, isVisible }) {
    const { width, height } = Dimensions.get('window');
    const [modalVisible, setModalVisible] = useState(true);

    if (!isLoading) {
        return null;
    } else {
        return (
            <>
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                >
                    <View 
                    style={[styles.container, { backgroundColor: isVisible ? '#ffffff' : '#00000030', width, height }]}
                    >
                        <View style={styles.containView}>
                            <Text style={styles.titleText}>
                                <ActivityIndicator size="large" color="#880808" />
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
        alignItems: 'center',
        justifyContent: 'center',
    },
    containView: {
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        shadowColor: '#333333',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 10,
        borderRadius: 6,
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
