import React, { Component } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AntIcon from 'react-native-vector-icons/AntDesign';

const HeaderBar = (props) => {
    return (
        <View style={styles.headerBar}>
            <View style={styles.headerLeftBar}>
                <TouchableOpacity onPress={() => props?.onBackHandler()}>
                    <AntIcon name="arrowleft" size={30} color={'#ffffff'} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{props.title}</Text>
            </View>
            {props.rightTitle && (
                <View>
                    <TouchableOpacity onPress={() => props?.onNextHandler()} style={styles.rightBtnView}>
                    <AntIcon name="plus" size={12} color={'#ffffff'} />
                        <Text style={styles.rightText}>{props.rightTitle}</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    headerBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#880808',
        height: 64,
        paddingHorizontal: 16,
    },
    headerLeftBar: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTitle: {
        color: '#ffffff',
        fontSize: 18,
        paddingLeft: 12,
        fontFamily: 'PlusJakartaSans-SemiBold',
    },
    rightText: {
        color: '#ffffff',
        fontSize: 10,
        fontFamily: 'PlusJakartaSans-Medium',
        paddingLeft:4,
    },
    rightBtnView:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'center',
        paddingHorizontal:10,
        paddingVertical:6,
        borderWidth:1,
        borderColor:'#486B48',
        borderRadius:50,
    }
});

export default HeaderBar;
