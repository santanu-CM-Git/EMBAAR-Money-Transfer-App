import React, { Component, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import { appImages } from '../theme/images.theme';
import moment from 'moment';

const TransactionCard = (props) => {
    return (
        <View style={[styles.container, props.lastItem ? styles.lastItemStyle : null]}>
            <View style={styles.profileImgView}>
                {props.profileImg ?
                    <ImageWithPlaceholder
                        source={{ uri: props.profileImg }}
                        placeholderSource={appImages.user}
                        style={styles}
                    />
                    : <Image
                        source={appImages.user}
                        resizeMode='cover'
                        style={styles.profileImg} />}
            </View>
            <View style={styles.detailsContainer}>
                <View style={styles.nameView}>
                    <Text style={styles.usernameText}>{props.name}</Text>
                    <Text style={styles.datetimeText}><Text style={{ color: '#5D6979' }}>Date : </Text>{moment(props.datetime).format('YYYY-MM-DD HH:mm')}</Text>
                </View>
                <View style={styles.priceView}>
                    <Text style={[styles.priceText, { color: props.status == "credit" ? '#1CAB04' : '#E50707' }]}>{props.status == "credit" ? '+' : '-'} <FontIcon name="gbp" size={13} color={props.status == "credit" ? '#1CAB04' : '#E50707'} /> {props.price}</Text>
                    <Text style={styles.statusText}>{props.status}</Text>
                </View>
            </View>
        </View>
    );
};

// define your styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: 70,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderStyle: 'solid',
        borderColor: 'rgba(227, 227, 227, 8)',
    },
    lastItemStyle: {
        borderColor: '#ffffff',
    },
    profileImgView: {
        //width: 44,
    },
    profileImg: {
        width: 40,
        height: 40,
        borderRadius: 50,
    },
    detailsContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginLeft: 12,
    },
    nameView: {
        //flex: 1,
    },
    priceView: {
        //width: 50,
        //backgroundColor: 'red'
    },
    priceText: {
        fontSize: 13,
        color: '#1CAB04',
        fontFamily: 'PlusJakartaSans-Bold',
        textAlign: 'right',
        paddingBottom: 8,
    },
    statusText: {
        fontSize: 11,
        color: '#8B939D',
        fontFamily: 'PlusJakartaSans-Medium',
        textAlign: 'right',
        textTransform: 'capitalize',
    },
    usernameText: {
        fontSize: 13,
        color: '#363F4B',
        fontFamily: 'PlusJakartaSans-Bold',
        paddingBottom: 8,
    },
    datetimeText: {
        color: '#8B939D',
        fontSize: 11,
        fontFamily: 'PlusJakartaSans-Medium',
    }
});

//make this component available to the app
export default TransactionCard;


const ImageWithPlaceholder = ({ source, placeholderSource, style }) => {
    const [loading, setLoading] = useState(true);

    return (
        <View>
            {loading && (
                <Image
                    source={placeholderSource}
                    style={style.profileImg}
                    resizeMode="cover"
                />
            )}
            <Image
                source={source}
                style={style.profileImg}
                resizeMode="cover"
                onLoadEnd={() => setLoading(false)}
            />
        </View>
    );
};
