import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import {COLORS, SPACING, FONT_SIZES} from '../constants';

interface DropdownProps {
  label?: string;
  value: string;
  placeholder?: string;
  onPress: () => void;
  containerStyle?: ViewStyle;
  compact?: boolean;
}

export const Dropdown = ({
  label,
  value,
  placeholder,
  onPress,
  containerStyle,
  compact = false,
}: DropdownProps) => {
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
      <TouchableOpacity
        style={styles.dropdown}
        onPress={onPress}
        activeOpacity={0.7}>
        <Text style={[styles.dropdownText, !value && styles.placeholderText]}>
          {value || placeholder}
        </Text>
        <Text style={styles.chevron}>▼</Text>
      </TouchableOpacity>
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
  dropdown: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 8,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: 'transparent',
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
  },
  placeholderText: {
    color: COLORS.gray,
  },
  chevron: {
    fontSize: 10,
    color: COLORS.gray,
  },
});
