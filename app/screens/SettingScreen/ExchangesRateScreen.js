import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Dimensions,
    LogBox,
    TouchableWithoutFeedback,
    Keyboard,
} from 'react-native';
import CountryPicker, { Flag, CountryCodeList } from '@islacel/react-native-country-picker-modal/src';
import HeaderBar from '../../components/HeaderBar';
import { useNavigation } from '@react-navigation/native';
import Config from 'react-native-config';
// import getCountries from 'world-countries';

// Suppress defaultProps warnings for CountryModal
LogBox.ignoreLogs([/.*defaultProps.*/]);

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// List of allowed currencies
const ALLOWED_CURRENCIES = [
    'EUR', 'USD', 'JPY', 'BGN', 'CZK', 'DKK', 'GBP', 'HUF', 'PLN', 'RON',
    'SEK', 'CHF', 'ISK', 'NOK', 'HRK', 'RUB', 'TRY', 'AUD', 'BRL', 'CAD',
    'CNY', 'HKD', 'IDR', 'ILS', 'INR', 'KRW', 'MXN', 'MYR', 'NZD', 'PHP',
    'SGD', 'THB', 'ZAR',
];
const ALL_ALLOW_COUNTRY = [
    'AU', 'AT', 'BE', 'BG', 'BR', 'CA', 'CH', 'CN', 'CY', 'CZ', 'DE', 'DK', 'EE',
    'ES', 'FI', 'FR', 'GB', 'GR', 'HK', 'HR', 'HU', 'ID', 'IE', 'IL', 'IN', 'IS',
    'IT', 'JP', 'KR', 'LI', 'LT', 'LU', 'LV', 'MT', 'MX', 'MY', 'NL', 'NO', 'NZ',
    'PH', 'PL', 'PT', 'RO', 'RU', 'SE', 'SG', 'SI', 'SK', 'TH', 'TR', 'US', 'ZA'
]


const ExchangesRateScreen = () => {
    const [fromCountry, setFromCountry] = useState({ name: 'United States', flag: 'US', currency: 'USD' });
    const [toCountry, setToCountry] = useState({ name: 'United Kingdom', flag: 'GB', currency: 'GBP' });
    const [amount, setAmount] = useState('1');
    const [activeSheet, setActiveSheet] = useState(null); // 'from', 'to', or null
    const [rates, setRates] = useState({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigation = useNavigation();

    // Fetch live exchange rates
    useEffect(() => {
        setLoading(true);
        fetch(`${Config.BASE_URL}api/getCurrencyRates`)
            .then(response => response.json())
            .then(data => {
                console.log('API Response:', data);
                setRates(data.data || {});
                setError(null);
                setLoading(false);
            })
            .catch(err => {
                console.error('Fetch Error:', err);
                setError('Failed to fetch rates');
                setLoading(false);
            });
    }, []);

    const handleSwap = () => {
        const temp = fromCountry;
        setFromCountry(toCountry);
        setToCountry(temp);
    };

    const getConvertedAmount = () => {
        if (loading || Object.keys(rates).length === 0) {
            return 'Loading...';
        }
        const input = parseFloat(amount || '0');
        const fromRate = rates[fromCountry.currency];
        const toRate = rates[toCountry.currency];
        // console.log('fromRate:', fromCountry, 'toRate:', toCountry);

        if (!fromRate || !toRate) {
            return 'N/A';
        }
        const converted = (input / fromRate) * toRate;
        return isNaN(converted) ? 'N/A' : converted.toFixed(5);
    };

    const onBackHandler = () => {
        navigation.goBack();
    };

    const openSheet = (type) => {
        setActiveSheet(type);
    };

    const closeSheet = () => {
        setActiveSheet(null);
    };

    const handleCountrySelect = (country, type) => {
        const currency = country.currency ? country.currency[0] : 'Unknown';
        //   console.log('Selected Country:', country);
        const newCountry = {
            name: country.name,
            flag: country.cca2,
            currency,
        };
        if (type === 'from') {
            setFromCountry(newCountry);
        } else {
            setToCountry(newCountry);
        }
        closeSheet();
    };


    return (
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.safe}>
                <HeaderBar
                    title="Exchange Rate"
                    onBackHandler={onBackHandler}
                    onNextHandler={() => { }}
                />

                <View style={styles.container}>
                    <View style={styles.card}>
                        {/* Error Message */}
                        {error && (
                            <Text style={styles.errorText}>{error}</Text>
                        )}

                        {/* Country Pickers */}
                        <View style={styles.pickerRow}>
                            <TouchableOpacity
                                style={styles.pickerBox}
                                onPress={() => openSheet('from')}
                                activeOpacity={0.7}
                            >
                                <Flag countryCode={fromCountry.flag} />
                                <Text style={styles.country} numberOfLines={1} ellipsizeMode="tail">
                                    {fromCountry.name} ({fromCountry.currency})
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleSwap}
                                style={styles.swapBtn}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.swap}>⇄</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.pickerBox}
                                onPress={() => openSheet('to')}
                                activeOpacity={0.7}
                            >
                                <Flag countryCode={toCountry.flag} />
                                <Text style={styles.country} numberOfLines={1} ellipsizeMode="tail">
                                    {toCountry.name} ({toCountry.currency})
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Input / Output */}
                        <View style={styles.inputRow}>
                            <TextInput
                                style={styles.input}
                                keyboardType="decimal-pad"
                                value={amount}
                                onChangeText={setAmount}
                                placeholder="Enter amount"
                                placeholderTextColor="#9ca3af"
                            />
                            <View style={styles.resultBox}>
                                <Text style={styles.result}>{getConvertedAmount()}</Text>
                            </View>
                        </View>
                    </View>

                    {/* Country Picker Modal */}
                    {activeSheet && (
                        <CountryPicker
                            withFlag
                            withCurrency
                            withFilter
                            withAlphaFilter
                            countryCodes={ALL_ALLOW_COUNTRY}
                            // countryList={filteredCountries}
                            visible={activeSheet !== null}
                            onSelect={(country) => handleCountrySelect(country, activeSheet)}
                            onClose={closeSheet}
                            containerButtonStyle={styles.countryPickerButton}
                            theme={{
                                backgroundColor: '#fff',
                                fontSize: 16,
                                primaryColor: '#1f2937',
                                primaryColorVariant: '#4b5563',
                                onBackgroundTextColor: '#1f2937',
                            }}
                            modalProps={{
                                style: {
                                    height: SCREEN_HEIGHT * 0.8,
                                    backgroundColor: '#fff',
                                    borderTopLeftRadius: 20,
                                    borderTopRightRadius: 20,
                                },
                            }}
                            filterProps={{
                                placeholder: 'Search countries...',
                                style: {
                                    height: 50,
                                    borderRadius: 10,
                                    borderColor: '#e5e7eb',
                                    borderWidth: 1,
                                    paddingHorizontal: 12,
                                    marginHorizontal: 16,
                                    marginVertical: 10,
                                    color: '#1f2937',
                                },
                            }}
                            flatListProps={{
                                style: {
                                    marginHorizontal: 16,
                                },
                                contentContainerStyle: {
                                    paddingBottom: 20,
                                },
                            }}
                        />
                    )}
                </View>
        </SafeAreaView>
            </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    container: {
        padding: 20,
        flex: 1,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 20,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
        elevation: 6,
        marginBottom: 20,
    },
    pickerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    pickerBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f3f4f6',
        padding: 14,
        borderRadius: 12,
        flex: 1,
        marginHorizontal: 6,
    },
    country: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1f2937',
        flex: 1,
        marginLeft: 10,
    },
    swapBtn: {
        padding: 12,
        borderRadius: 12,
        backgroundColor: '#f3f4f6',
    },
    swap: {
        fontSize: 28,
        color: '#4b5563',
    },
    inputRow: {
        flexDirection: 'row',
        marginTop: 28,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    input: {
        backgroundColor: '#f3f4f6',
        flex: 1,
        borderRadius: 12,
        padding: 16,
        fontSize: 18,
        fontWeight: '600',
        marginRight: 12,
        textAlign: 'center',
        color: '#111827',
    },
    resultBox: {
        backgroundColor: '#e5e7eb',
        padding: 16,
        borderRadius: 12,
        minWidth: 130,
        alignItems: 'center',
    },
    result: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    errorText: {
        color: '#dc2626',
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 10,
    },
    countryPickerButton: {
        display: 'none', // Hide default button since we use custom TouchableOpacity
    },
});

export default ExchangesRateScreen;