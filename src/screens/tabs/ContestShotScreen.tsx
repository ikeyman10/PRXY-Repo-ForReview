import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {COLORS, SPACING, FONT_SIZES} from '../../constants';
import {ProfileStackParamList} from '../../types';
import {Input, Button, Dropdown} from '../../components';

type ContestShotScreenNavigationProp = NativeStackNavigationProp<
  ProfileStackParamList,
  'ContestShot'
>;

type ContestShotScreenProps = {
  navigation: ContestShotScreenNavigationProp;
};

export const ContestShotScreen = ({navigation}: ContestShotScreenProps) => {
  const [golfCourse, setGolfCourse] = useState('Eagle Creek Golf Club');
  const [date, setDate] = useState('12/04/2026');
  const [time, setTime] = useState('07:00 PM');
  const [shotDetails, setShotDetails] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contest a Shot</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Dropdown
          label="Golf Course"
          value={golfCourse}
          placeholder="Select golf course"
          onPress={() => {}}
          compact
        />

        <View style={styles.row}>
          <Dropdown
            label="Date"
            value={date}
            placeholder="Select date"
            onPress={() => {}}
            containerStyle={styles.halfWidth}
            compact
          />
          <Dropdown
            label="Time"
            value={time}
            placeholder="Select time"
            onPress={() => {}}
            containerStyle={styles.halfWidth}
            compact
          />
        </View>

        <Input
          label="Shot Details"
          placeholder="Drop details here.."
          multiline
          numberOfLines={6}
          value={shotDetails}
          onChangeText={setShotDetails}
          maxLength={300}
          compact
        />
        <Text style={styles.characterCount}>{shotDetails.length}/300</Text>

        <Button title="SUBMIT" onPress={() => {}} style={styles.submitButton} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  halfWidth: {
    flex: 1,
  },
  characterCount: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.gray,
    textAlign: 'left',
    marginTop: -SPACING.sm,
    marginBottom: SPACING.md,
  },
  submitButton: {
    marginTop: SPACING.lg,
  },
});
