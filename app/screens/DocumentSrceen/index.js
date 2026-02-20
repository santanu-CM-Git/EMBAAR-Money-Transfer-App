import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, TurboModuleRegistry } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import HeaderBar from '../../components/HeaderBar';
import { appImages } from '../../theme/images.theme';


const DocumentSrceen = () => {


    const navigation = useNavigation();

    const documentStatus = useSelector(state => state.userReducer.documentStatus);


    const onBackHandler = () => {
        navigation.goBack()
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Document Status"
                onBackHandler={() => onBackHandler()}
            />
            <View style={styles.documentContainer}>
                <View style={styles.documentCard}>
                    <View style={styles.documentItem}>
                        <View>
                            <Text style={styles.itemTitle}>Utility</Text>
                        </View>
                        {documentStatus == 1 ?
                            <View style={[styles.appStatusBtn]}>
                                <Text style={[styles.statusText, { color: '#009A31' }]}>Approved</Text>
                            </View> :
                            <View style={styles.statusBtn}>
                                <Text style={styles.statusText}>Pending</Text>
                            </View>}
                    </View>
                    <View style={[styles.documentItem, { borderColor: '#ffffff' }]}>
                        <View>
                            <Text style={styles.itemTitle}>Identification</Text>
                        </View>
                        {documentStatus == 1 ?
                            <View style={[styles.appStatusBtn]}>
                                <Text style={[styles.statusText, { color: '#009A31' }]}>Approved</Text>
                            </View> :
                            <View style={styles.statusBtn}>
                                <Text style={styles.statusText}>Pending</Text>
                            </View>}
                    </View>
                </View>

            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    documentContainer: {
        padding: 16,
    },
    documentCard: {
        paddingHorizontal: 12,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#EEF0F5',
        borderRadius: 8,
    },
    documentItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: '#E3E3E3',
        paddingVertical: 12,
    },
    itemTitle: {
        color: '#000000',
        fontSize: 14,
        lineHeight: 20,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    statusBtn: {
        width: 76,
        height: 27,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F0CA30',
        backgroundColor: '#FFFBEB',
        borderRadius: 50,
    },
    statusText: {
        color: '#F0CA30',
        fontSize: 12,
        lineHeight: 16,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    appStatusBtn: {
        width: 76,
        height: 27,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#009A31',
        backgroundColor: '#CEFFCE',
        borderRadius: 50,
    },
});

export default DocumentSrceen;
