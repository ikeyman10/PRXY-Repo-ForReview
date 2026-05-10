import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {Button, Input} from '../../components';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {ProfileStackParamList} from '../../types';

type AccountSettingsScreenProps = {
  navigation: NativeStackNavigationProp<
    ProfileStackParamList,
    'AccountSettings'
  >;
};

export const AccountSettingsScreen = ({
  navigation,
}: AccountSettingsScreenProps) => {
  const [firstName, setFirstName] = useState('Chris');
  const [lastName, setLastName] = useState('Manus');
  const [email, setEmail] = useState('cmanus@domain.com');
  const [phoneNumber, setPhoneNumber] = useState('(555) 555-5555');

  const handleSaveChanges = () => {
    // TODO: Implement save changes logic with API
    console.log('Save changes:', {firstName, lastName, email, phoneNumber});
  };

  const handleProfileImagePress = () => {
    // TODO: Implement image picker
    console.log('Change profile image');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Account Settings</Text>
        </View>

        {/* Profile Image */}
        <TouchableOpacity
          style={styles.profileImageContainer}
          onPress={handleProfileImagePress}
          activeOpacity={0.7}>
          <View style={styles.profileImageWrapper}>
            <View style={styles.profileImagePlaceholder}>
              <Text style={styles.profileImageText}>👤</Text>
            </View>
            <View style={styles.editBadge}>
              <Text style={styles.editIcon}>📷</Text>
            </View>
          </View>
          <Text style={styles.profileImageLabel}>Profile Image</Text>
        </TouchableOpacity>

        {/* Form Fields */}
        <View style={styles.form}>
          <Input
            label="First Name"
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First Name"
            compact
          />

          <Input
            label="Last Name"
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last Name"
            compact
          />

          <Input
            label="E-mail Address"
            value={email}
            onChangeText={setEmail}
            placeholder="email@domain.com"
            keyboardType="email-address"
            autoCapitalize="none"
            compact
          />

          <Input
            label="Phone Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="(555) 555-5555"
            keyboardType="phone-pad"
            compact
          />
        </View>

        {/* Save Button */}
        <Button
          title="SAVE CHANGES"
          onPress={handleSaveChanges}
          style={styles.saveButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  backIcon: {
    fontSize: 32,
    color: COLORS.white,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.white,
    flex: 1,
    textAlign: 'center',
    marginRight: 40, // Offset for back button to center title
  },
  profileImageContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  profileImageWrapper: {
    position: 'relative',
    marginBottom: SPACING.xs,
  },
  profileImagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.darkGray,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: COLORS.inputBorder,
  },
  profileImageText: {
    fontSize: 42,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.black,
  },
  editIcon: {
    fontSize: 16,
  },
  profileImageLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.white,
    fontWeight: '500',
  },
  form: {
    gap: SPACING.sm,
  },
  saveButton: {
    marginTop: SPACING.lg,
  },
});
