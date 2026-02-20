import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const PayCard = ({ publicKey, email, amount, onSuccess, onFailure }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const paymentUrl = `https://checkout.paystack.com/pay?key=${publicKey}&email=${email}&amount=${amount * 100}`;

  // Add a timeout to handle slow loading
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading(false);
      setError(true); // Could indicate a problem loading the page
    }, 30000); // 30 seconds timeout, for example

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      {loading && !error && (
        <ActivityIndicator
          size="large"
          color="#0000ff"
          style={styles.loader}
        />
      )}
      {error && <Text style={styles.errorText}>An error occurred while processing the payment.</Text>}
      <WebView
        source={{ uri: paymentUrl }}
        style={{ flex: 1 }}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        onNavigationStateChange={(event) => {
          console.log('Current URL:', event.url);  // Inspect URL
          if (event.url.includes('status=success')) {
            onSuccess && onSuccess(event);
          } else if (event.url.includes('status=failure')) {
            onFailure && onFailure(event);
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -20,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default PayCard;
