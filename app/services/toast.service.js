import React from 'react';
import { ActivityIndicator } from 'react-native';
import { showMessage, hideMessage } from 'react-native-flash-message';

export function successMessage(
    title,
    desc,
    duration = 4850,
    onPress = () => { }
) {
    showMessage({
        message: Capitalize(title),
        description: desc,
        style: {
            paddingVertical: 3,
            paddingHorizontal: 20,
        },
        onPress,
        duration,
        type: 'success',
    });
}


export function loadingMessage(
    title,
    desc,
    duration = 4850,
    onPress = () => { }
) {
    showMessage({
        message: Capitalize(title),
        description: desc,
        autoHide: false,
        onPress,
        type: 'info',
        hideOnPress: false,
        duration,
        icon: (props) => (
            <ActivityIndicator size={'small'} color={'#ffffff'} {...props} />
        ),
        iconProps: {
            style: {
                marginRight: 10,
            },
        },
    });
}


export function errorMessage(
    title,
    desc,
    duration = 4850,
    onPress = () => { }
) {
    showMessage({
        message: Capitalize(title),
        description: desc,
        onPress,
        duration,
        type: 'danger',
    });
}

function Capitalize(str) {
    return str.slice(0, 1).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Displays an info message using react-native-flash-message.
 *
 * @param {string} title - The title of the info message.
 * @param {string} [desc] - The description of the info message.
 * @param {number} [duration=4850] - The duration in milliseconds for which the info message will be displayed.
 * @param {Function} [onPress=() => {}] - Callback function to be executed when the info message is pressed.
 *
 * @example
 * infoMessage('Info', 'This is an informative message');
 */
export function infoMessage(
    title,
    desc,
    duration = 4850,
    onPress = () => { }
) {
    showMessage({
        message: Capitalize(title),
        description: desc,
        style: {
            paddingVertical: 3,
            paddingHorizontal: 20,
        },
        onPress,
        duration,
        type: 'info',
    });
}

export { hideMessage };
