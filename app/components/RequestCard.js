import React, { Component, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import FontIcon from 'react-native-vector-icons/FontAwesome';
import { appImages } from '../theme/images.theme';
import moment from 'moment';

const RequestCard = (props) => {
    return (
        <View style={[styles.container, props.lastItem ? styles.lastItemStyle : null]}>
            <View style={styles.profileImgView}>
                {props.data?.user_profile_pic ?
                 <ImageWithPlaceholder
                        source={{ uri: props.data?.user_profile_pic }}
                        placeholderSource={appImages.user}
                        style={styles}
                    />
                    : <Image
                        source={appImages.user}
                        style={styles.profileImg} />}
            </View>
            <View style={styles.detailsContainer}>
                <View style={styles.nameView}>
                    <Text style={styles.usernameText}>{props.data?.con_full_name}</Text>
                    <Text style={styles.mmsText}>{props.data?.add_message}</Text>
                    <Text style={styles.datetimeText}><Text style={{ color: '#5D6979' }}>Date : </Text>{moment(props.data?.created_at).format('YYYY-MM-DD HH:mm')}</Text>
                </View>
                <View style={styles.priceView}>
                    <Text style={styles.priceText}><FontIcon name="gbp" size={13} color="#000000" /> {props.data.total_amount}</Text>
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
        height: 80,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#E3E3E3',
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
        color: '#000000',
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
        paddingBottom: 1,
    },
    datetimeText: {
        color: '#8B939D',
        fontSize: 10,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    mmsText: {
        fontSize: 12,
        color: '#363F4B',
        fontFamily: 'PlusJakartaSans-Medium',
        paddingBottom: 3
    }
});

//make this component available to the app
export default RequestCard;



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

