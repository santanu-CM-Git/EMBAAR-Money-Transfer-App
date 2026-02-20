import React, { useState, useRef, useEffect } from 'react';
import { Modal, View, StyleSheet, TouchableOpacity, Text, Image, Dimensions, PermissionsAndroid, Platform } from "react-native";
import { appImages } from '../theme/images.theme';
import { launchImageLibrary } from 'react-native-image-picker';


export default function ProfileSheet(props) {
    const { width, height } = Dimensions.get("window");
    const [imageUri, setImageUri] = useState(props.profileImg);
    const [file, setFile] = useState(null);


    const requestGalleryPermission = async () => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                    {
                        title: "Gallery Access Permission",
                        message: "This app needs access to your photo gallery to select a profile picture.",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK",
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        }
        return true; // No need to request permissions on iOS explicitly
    };

    const onChooseImage = async () => {

        const hasPermission = await requestGalleryPermission();
        if (!hasPermission) {
            console.log('Gallery permission denied');
            return;
        }

        const options = {
            mediaType: 'photo',
            quality: 1,
        };

        // Open the gallery to choose an image
        launchImageLibrary(options, (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.log('ImagePicker Error: ', response.errorMessage);
            } else {
                const { uri, type, fileName } = response.assets[0];
                setFile(response.assets[0]);
                setImageUri(uri);
            }
        });
    };

    const onUploadProfile = (file) => {
        props.uploadProfile(file);
        setFile(null);
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={props.modalVisible}
            onRequestClose={props.closeHandler}
        >
            <View style={[styles.container, { width, height }]}>
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={props.closeHandler}
                />
                <View style={styles.containView}>
                    <View style={styles.profileView}>

                        <View style={styles.profileCircle}>
                            {imageUri ?
                                <Image source={{ uri: imageUri }} style={styles.profileImg} />
                                :
                                <Image
                                    source={appImages.user}
                                    style={styles.profileImg}
                                />
                            }
                        </View>
                        <TouchableOpacity
                            onPress={() => onChooseImage()}
                            style={styles.profileChangeBtn}>
                            <Text style={styles.changeProfileText}>Change Profile</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            disabled={!file}
                            onPress={() => onUploadProfile(file)}
                            style={[styles.profileBtn, { backgroundColor: file ? '#880808' : '#8B939D' }]}>
                            <Text style={styles.profileBtnText}>Upload</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    overlay: {
        flex: 1, // Covers the entire screen behind the modal
    },
    containView: {
        backgroundColor: "#ffffff",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 5,
    },
    profileView: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileCircle: {
        width: 120,
        height: 120,
        backgroundColor: '#f1f1f1f1',
        borderRadius: 100,
        borderWidth: 2,
        padding: 2,
        borderColor: '#A4A5B2'
    },
    profileImg: {
        width: '100%',
        height: '100%',
        borderRadius: 100,
    },
    profileBtn: {
        width: 198,
        height: 40,
        backgroundColor: '#880808',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        marginTop: 22,
    },
    profileBtnText: {
        color: '#ffffff',
        fontSize: 13,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    changeProfileText: {
        color: '#000000',
        fontSize: 13,
        fontFamily: 'PlusJakartaSans-Regular',
        textDecorationLine: 'underline'
    },
    profileChangeBtn: {
        paddingTop: 10,
    }
});
