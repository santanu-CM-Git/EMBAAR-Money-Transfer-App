import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import { appImages } from '../theme/images.theme';

function IconPrinter(props) {
    switch (props.label) {
        case 'HomeScreen':
            return (
                <View style={styles.tavIconView}>
                    <Image
                        tintColor={"#880808"}
                        source={props.isFocused ? appImages.homeSolid : appImages.homeOutline}
                        style={styles.tabIconStyle}
                    />
                    <Text style={[styles.tabTitle, props.isFocused ? styles.tabActive : styles.tabInActive]}>Home</Text>
                </View>
            );
        case 'ContactScreen':
            return (
                <View style={styles.tavIconView}>
                    <Image
                        tintColor={"#880808"}
                        source={props.isFocused ? appImages.contactSolid : appImages.contactOutline}
                        style={styles.tabIconStyle}
                    />
                    <Text style={[styles.tabTitle, props.isFocused ? styles.tabActive : styles.tabInActive]}>Contacts</Text>
                </View>
            );
        case 'SettingScreen':
            return (
                <View style={styles.tavIconView}>
                    <Image
                        tintColor={"#880808"}
                        source={props.isFocused ? appImages.settingSolid : appImages.settingOutline}
                        style={styles.tabIconStyle}
                    />
                    <Text style={[styles.tabTitle, props.isFocused ? styles.tabActive : styles.tabInActive]}>Settings</Text>
                </View>
            );
        case 'ProfileScreen':
            return (
                <View style={styles.tavIconView}>
                    <Image
                        tintColor={"#880808"}
                        source={props.isFocused ? appImages.profileSolid : appImages.profileOutline}
                        style={styles.tabIconStyle}
                    />
                    <Text style={[styles.tabTitle, props.isFocused ? styles.tabActive : styles.tabInActive]}>Profile</Text>
                </View>
            );
        default:
            return null
    }
}

export default function HomeTabBar({ state, descriptors, navigation }) { // Destructuring props
    if (!state || !state.routes) return null; // Safeguard in case state or routes is undefined

    return (
        <View style={styles.tabContainer}>
            {/* <View
                style={styles.tabMainSannerView}>
                <TouchableOpacity style={styles.tabSannerView}>
                    <Image
                        source={appImages.qrScanner}
                        style={styles.tabScaneImg}
                    />
                </TouchableOpacity>
            </View> */}

            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;
                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name, route.params);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                return (
                    <TouchableOpacity
                        key={index}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? { selected: true } : {}}
                        accessibilityLabel={options.tabBarAccessibilityLabel}
                        testID={options.tabBarTestID}
                        onPress={onPress}
                        onLongPress={onLongPress}
                        style={[
                            styles.tabItemContainer,
                            // index === 1 ? { marginRight: 30 } : null,
                            // index === 2 ? { marginLeft: 30 } : null,
                        ]}>
                        <IconPrinter label={label} isFocused={isFocused} />
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
        height: 70,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 }, // Negative height to place shadow at the top
        shadowOpacity: 0.25,
        shadowRadius: 4,
        // Android Shadow workaround
        ...Platform.select({
            android: {
                elevation: 5,
                overflow: 'hidden', // Helps prevent the gradient overlay from spilling outside
            },
        }),
    },
    tabItemContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    tavIconView: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabTitle: {
        fontSize: 11,
        fontFamily: 'PlusJakartaSans-Medium',
    },
    tabIconStyle: {
        width: 30,
        height: 30,
        resizeMode: 'contain'
    },
    tabActive: {
        color: '#880808',
    },
    tabInActive: {
        color: '#8B939D',
    },
    badgeView: {
        position: 'absolute',
        top: -8,
        left: 20,
        width: 10,
        height: 10,
        borderWidth: 1,
        borderColor: '#ffffff',
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000000',
    },
    badgeStyle: {
        color: '#ffffff',
        fontSize: 10,
    },
    tabMainSannerView: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        top: -25,
    },
    tabSannerView: {
        height: 45,
        width: 45,
        backgroundColor: '#880808',
        borderRadius: 25,
        position: 'absolute',
        top: 37,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabScaneImg: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    }
});
