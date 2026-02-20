import React, { useState, useEffect } from 'react';
import { View, Button, Text } from 'react-native';
import { StripeProvider, useStripe } from '@stripe/stripe-react-native';
import CheckoutCard from '../../components/CheckoutCard';

const CheckoutScreen = () => {
  // Stripe publishable key removed for demo version - should be loaded from environment/config
  const [publishableKey, setPublishableKey] = useState('YOUR_STRIPE_PUBLISHABLE_KEY');
  const { createToken } = useStripe();

  const handleAddBankAccount = async () => {
    const { token, error } = await createToken({
      type: 'BankAccount',
      accountNumber: '000123456789',
      routingNumber: '110000000',
      country: 'US',
      currency: 'usd',
      accountHolderName: 'John Doe',
      accountHolderType: 'individual', // or 'company'
    });

    if (error) {
      console.error('Error creating token:', error);
    } else {
      console.log('Token created:', token);

      // Send token to your backend
      // await fetch('YOUR_BACKEND_URL/add-bank-account', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     accountId: 'acct_1ExampleRecipient', // Replace with Stripe Connect account ID
      //     token: token.id,
      //   }),
      // });
    }
  };

  // }

  // return (
  //   <StripeProvider publishableKey={publishableKey}>
  //     <CheckoutCard />
  //   </StripeProvider>
  // );
  return (
    <Button title="Add Bank Account" onPress={handleAddBankAccount} />
  );
}

export default CheckoutScreen;
