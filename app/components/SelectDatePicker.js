import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SelectDatePicker = (props) => {
    const [isDate, setIsDate] = useState(false);
    return (
        <View style={styles.container}>
            {/* {console.log('value..', props.value)} */}
            <TextInput
                onPressIn={() => setIsDate(true)}
                style={styles.inputText}
                placeholder="DD-MM-YYYY"
                placeholderTextColor="#8B939D"
                editable={false}
                value={props.value ? moment(props.value).format('DD-MM-YYYY') : ''}
            />
            <TouchableOpacity
                onPress={() => setIsDate(true)}
                style={styles.personalPickerBtn}>
                <Ionicons name="calendar-outline" size={20} color={'#7F8896'} />
            </TouchableOpacity>
            <DatePicker
                modal
                open={isDate}
                mode="date"
                date={props.value || new Date()}
                minimumDate={props.minimumDate}
                maximumDate={props.maximumDate}
                onConfirm={(date) => {
                    setIsDate(false);
                    props.onChangeHandler(date);
                }}
                onCancel={() => setIsDate(false)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    inputText: {
        height: 48,
        color: "#8B939D",
        borderRadius: 8,
        paddingHorizontal: 16,
        borderColor: '#DAE0EA',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    personalPickerBtn: {
        width: 50,  // Increase width for testing
        height: 48,
        flexDirection: 'row',
        justifyContent: 'center', // Horizontal centering in a row direction
        alignItems: 'center',     // Vertical centering
        position: 'absolute',
        top: 0,
        right: 0,
    },
});

export default SelectDatePicker;
