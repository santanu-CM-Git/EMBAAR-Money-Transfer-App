import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AntIcon from 'react-native-vector-icons/AntDesign';
import Font6Icon from 'react-native-vector-icons/FontAwesome6';
import { Dropdown } from 'react-native-element-dropdown';

const SelectDropdown = (props) => {

    const renderItem = item => {
        return (
            <View style={styles.item}>
                <Text style={styles.textItem}>{item.label}</Text>
                {item.value === props.value && (
                    <AntIcon
                        style={styles.dropIcon}
                        color="#880808"
                        name="Safety"
                        size={20}
                    />
                )}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Dropdown
                // mode="modal"
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={props.data}
                search={props.search}
                maxHeight={300}
                labelField="label"
                valueField="value"
                placeholder={props.placeholder}
                searchPlaceholder="Search..."
                value={props.value}
                onChange={item => props.onChangeHandler(item)}
                renderRightIcon={() => (
                    <Font6Icon
                        style={styles.dropIcon}
                        color={"#9C9C9C"}
                        name="angle-down"
                        size={16}
                    />
                )}
                renderItem={renderItem}
                dropdownPosition={props.position}
                keyboardAvoiding={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        //flex: 1,
    },
    dropdown: {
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
    dropIcon: {
        marginRight: 0,
    },
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItem: {
        flex: 1,
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
        color: '#8B939D'
    },
    placeholderStyle: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
        color: '#8B939D'
    },
    selectedTextStyle: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans-Medium',
        color: '#8B939D'
    },
    iconStyle: {
        width: 26,
        height: 26,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});

export default SelectDropdown;
