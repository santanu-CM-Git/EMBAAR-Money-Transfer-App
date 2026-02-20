import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TurboModuleRegistry } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import HTMLView from 'react-native-htmlview';
import HeaderBar from '../../components/HeaderBar';
import { getTermsAndConditionsThunk } from '../../redux/thunks/master.thunk';
import GlobalLoading from '../../components/GlobalLoading';

const TermsConditionScreen = () => {

    const navigation = useNavigation();
    const dispatch = useDispatch();

    const [htmlContent, setHtmlContent] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const content = `<storng>Lorem Ipsum</storng> is simply dummy text of the printing and typesetting industry. <br/>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`;

    useEffect(() => {
        fetchTermsConditionsDetails();
        return () => {
            setHtmlContent('');
        }
    }, [dispatch]);

    const fetchTermsConditionsDetails = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await dispatch(getTermsAndConditionsThunk()).unwrap();
            if (res.status === 200) {
                setHtmlContent(res.data);
            } else {
                console.error("Unexpected response status:", res.status);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions details:", error);
        } finally {
            setIsLoading(false);
        }
    }, [dispatch]);

    const onBackHandler = () => {
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <HeaderBar
                title="Terms of Service"
                onBackHandler={() => onBackHandler()}
                onNextHandler={() => { }}
            />
            <ScrollView style={styles.contentView}>
                <HTMLView
                    paragraphBreaker={1}
                    value={htmlContent}
                />
            </ScrollView>
            <GlobalLoading isLoading={isLoading} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F8FA',
    },
    contentView: {
        padding: 16,
    },
    p: {
        fontSize: 16,
        color: '#000',
        lineHeight: 24,
    }

});

export default TermsConditionScreen;
