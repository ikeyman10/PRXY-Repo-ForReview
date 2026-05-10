import React, {useState} from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {COLORS, SPACING, FONT_SIZES} from '../constants';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  compact?: boolean;
  style?: TextStyle;
}

export const Input = ({
  label,
  error,
  containerStyle,
  compact = false,
  style,
  ...textInputProps
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        compact && styles.containerCompact,
        containerStyle,
      ]}>
      {label && (
        <Text style={[styles.label, compact && styles.labelCompact]}>
          {label}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          compact && styles.inputCompact,
          isFocused && styles.inputFocused,
          error && styles.inputError,
          textInputProps.multiline && styles.multilineInput,
          style,
        ]}
        placeholderTextColor={COLORS.gray}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...textInputProps}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  containerCompact: {
    marginBottom: SPACING.sm,
  },
  label: {
    fontSize: FONT_SIZES.md,
    fontWeight: '400',
    color: COLORS.white,
    marginBottom: SPACING.sm,
  },
  labelCompact: {
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    backgroundColor: 'transparent',
    minHeight: 48,
  },
  inputCompact: {
    paddingVertical: SPACING.xs,
    multilineInput: {
      minHeight: 100,
      textAlignVertical: 'top',
      paddingTop: SPACING.sm,
    },
    fontSize: FONT_SIZES.md,
    minHeight: 44,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.xs,
    marginTop: SPACING.xs,
  },
});
