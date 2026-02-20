import * as React from 'react';
import { Dimensions, ImageBackground, SafeAreaView, ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSharedValue } from 'react-native-reanimated';
import Carousel, { Pagination } from 'react-native-reanimated-carousel';
import { useDispatch, useSelector } from 'react-redux';
import { getBannerThunk } from '../../redux/thunks/master.thunk';
import { useNavigation } from '@react-navigation/native';

const data = [...new Array(6).keys()];
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

function IntroScreen() {
    const ref = React.useRef(null);
    const progress = useSharedValue(0);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    // Local loading state
    const [isLoading, setIsLoading] = React.useState(true);

    const onPressPagination = (index) => {
        ref.current?.scrollTo({
            count: index - progress.value,
            animated: true,
        });
    };

    const bannerList = useSelector((state) => state.masterReducer.bannerList);

    React.useEffect(() => {
        const fetchMasterData = async () => {
            try {
                setIsLoading(true); // Set loading to true before fetching
                await dispatch(getBannerThunk()).unwrap();
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setIsLoading(false); // Set loading to false after fetching (success or failure)
            }
        };

        fetchMasterData();
    }, [dispatch]);

    const handleNextPress = () => {
        if (ref.current) {
            ref.current.next();
        }
    };

    // Show loading indicator while fetching data
    if (isLoading) {
        return (
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#ff9a9e" />
                <Text style={{ marginTop: 10, fontSize: 16, color: '#333' }}>Loading...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            {bannerList && bannerList.length > 0 && (
                <>
              
                <Carousel
                    ref={ref}
                    width={width}
                    height={height/1.2}
                    data={bannerList}
                    autoPlay
                    autoPlayInterval={3000}
                    onProgressChange={progress}
                    renderItem={({ item }) => (
                        <ImageBackground source={{ uri: item.image_url }} resizeMode="cover" style={{ flex: 1 }}>
                           
                        </ImageBackground>
                    )}
                />
                   <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate('SigninScreen');
                                }}
                                style={{ position: 'absolute', right: 30, top: 30 }}
                            >
                                <Text style={{ textAlign: 'center', fontSize: 20, color: '#ffffff' }}>Skip</Text>
                            </TouchableOpacity>
                </>
            )}

            {bannerList && bannerList.length > 0 && (
                <LinearGradient
                    colors={['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.9)', '#ffffff']}
                    locations={[0, 0.3, 1]}
                    style={{ flex: 1, position: 'absolute', bottom: 0, left: 0, right: 0, height: height / 3, borderWidth: 0 }}
                >
                    <View style={styles.welcomeCard}>
                        <Text style={styles.welcomeText}>{bannerList[ref.current?.getCurrentIndex() ?? 0]?.name ?? ''}</Text>
                        <View style={{padding: 2, backgroundColor: '#880808', borderRadius: 20, width: '40%', marginBottom: 5}}></View>
                        <Text style={styles.taglineText}>
                            {bannerList[ref.current?.getCurrentIndex() ?? 0]?.description ?? ''}
                        </Text>
                    </View>

                    <Pagination.Basic
                        progress={progress}
                        data={bannerList.map((item, i) => ({ i }))}
                        dotStyle={{
                            width: 25,
                            height: 8,
                            backgroundColor: '#d3d3d3',
                            borderRadius: 20
                        }}
                        activeDotStyle={{
                            overflow: 'hidden',
                            backgroundColor: '#262626',
                        }}
                        containerStyle={{
                            gap: 5,
                            marginBottom: 3,
                        }}
                        horizontal
                        onPress={onPressPagination}
                    />

                    <View style={{ display: 'flex', paddingHorizontal: 40, alignItems: 'center' }}>
                        <TouchableOpacity
                            onPress={() => {
                                if (bannerList && bannerList.length > 0) {
                                    if (ref.current.getCurrentIndex() == (bannerList.length - 1)) {
                                        navigation.navigate('SigninScreen');
                                    }
                                    else {
                                        handleNextPress()
                                    }
                                }
                            }}
                            style={styles.nextButton}
                        >
                            <LinearGradient colors={['#ff9a9e', '#880808']} style={styles.gradientButton}>
                                <Text style={styles.nextButtonText}>Next</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </LinearGradient>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
    },
    carouselContent: {
        paddingHorizontal: 10,
    },
    itemContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        height: height * 0.4,
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
    },
    itemPlaceholder: {
        width: width * 0.85,
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 20,
    },
    paginationContainer: {
        paddingVertical: 15,
    },
    dotContainer: {
        marginHorizontal: 5,
    },
    activeDot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    glowEffect: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
        opacity: 0.8,
    },
    inactiveDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#d3d3d3',
    },
    welcomeCard: {
        padding: 20,
        marginVertical: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
        marginTop: 50
    },
    welcomeText: {
        fontSize: 26,
        fontWeight: '700',
        color: '#880808',
        marginBottom: 3,
    },
    taglineText: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        marginTop: 5
    },
    nextButton: {
        marginTop: 20,
        width: '100%',
    },
    gradientButton: {
        height: 60,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default IntroScreen;