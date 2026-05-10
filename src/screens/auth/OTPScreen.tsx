import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  TextInput,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import {useAuth} from '../../hooks';
import {Button} from '../../components';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {AuthStackParamList} from '../../types';

type OTPScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'OTP'>;
  route: RouteProp<AuthStackParamList, 'OTP'>;
};

export const OTPScreen = ({navigation, route}: OTPScreenProps) => {
  const {login} = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const {phoneNumber, fromRegistration} = route.params;

  // Create refs for each input
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleOtpChange = (text: string, index: number) => {
    // Only allow numeric input
    const numericText = text.replace(/[^0-9]/g, '');

    if (numericText.length === 0) {
      // Handle deletion
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);

      // Move to previous input on deletion
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else {
      // Take only the last digit entered
      const digit = numericText.slice(-1);
      const newOtp = [...otp];
      newOtp[index] = digit;
      setOtp(newOtp);

      // Automatically move to next input
      if (index < 5) {
        inputRefs.current[index + 1]?.focus();
      } else {
        // Dismiss keyboard on last digit
        inputRefs.current[index]?.blur();
      }
    }
  };

  const handleContinue = async () => {
    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      Alert.alert('Incomplete Code', 'Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    try {
      if (fromRegistration) {
        // For new registrations, verify OTP then show onboarding
        // In production, this would verify the code with the backend
        if (otpCode === '000000') {
          // Navigate to onboarding instead of logging in
          navigation.navigate('Onboarding', {phoneNumber});
        } else {
          throw new Error('Invalid verification code');
        }
      } else {
        // For regular login, verify OTP and login
        await login({phoneNumber, code: otpCode});
      }
    } catch (error) {
      Alert.alert(
        'Verification Failed',
        error instanceof Error ? error.message : 'Please try again',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = () => {
    Alert.alert(
      'Code Sent',
      'A new verification code has been sent to your phone',
    );
    setOtp(['', '', '', '', '', '']);
    // Focus first input after resend
    inputRefs.current[0]?.focus();
  };

  const maskPhoneNumber = (phone: string) => {
    // Format: (574) XXX-X838
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) XXX-X${cleaned.slice(9, 10)}${cleaned
        .slice(6, 9)
        .split('')
        .reverse()
        .join('')}`;
    }
    return phone;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <Text style={styles.logoTitle}>PRXY</Text>
            <Text style={styles.logoSubtitle}>GOLF LEAGUE</Text>
          </View>
        </View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              style={styles.otpBox}
              value={digit}
              onChangeText={text => handleOtpChange(text, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* Instructions */}
        <Text style={styles.instructions}>
          Enter the code we sent to your phone
        </Text>
        <Text style={styles.phoneNumber}>{maskPhoneNumber(phoneNumber)}</Text>

        {/* Resend Code */}
        <TouchableOpacity onPress={handleResendCode}>
          <Text style={styles.resendText}>Resend Code</Text>
        </TouchableOpacity>

        {/* Continue Button */}
        <Button
          title="CONTINUE"
          onPress={handleContinue}
          loading={isLoading}
          style={styles.continueButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  header: {
    paddingTop: SPACING.md,
    marginBottom: SPACING.xl * 2,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  backIcon: {
    fontSize: 32,
    color: COLORS.white,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 2,
  },
  logoSubtitle: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.white,
    letterSpacing: 3,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  otpBox: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: COLORS.inputBorder,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    fontSize: FONT_SIZES.xxl,
    fontWeight: '600',
    color: COLORS.white,
    textAlign: 'center',
  },
  instructions: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  phoneNumber: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  resendText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: SPACING.xl,
  },
  continueButton: {
    marginBottom: SPACING.xl,
  },
});
