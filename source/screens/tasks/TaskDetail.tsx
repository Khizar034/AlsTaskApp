import React,{useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {TaskStackParamList} from '../../navigation/navigationPropTypes';
import Header from '../../components/Header';
import COLORS from '../../utils/colors';
import Chip from '../../components/chip';
import Images from '../../assets/images';
import SwipeToStartTask from '../../components/swipeSlider';
import { useFocusEffect } from '@react-navigation/native';


type TaskDetailsProps = NativeStackScreenProps<
  TaskStackParamList,
  'TasksDetail'
>;

interface LabelValueRowProps {
  label: string;
  value: string;
  underlineValue?: boolean;
}

const LabelValueRow: React.FC<LabelValueRowProps> = ({
  label,
  value,
  underlineValue,
}) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text
        style={[
          styles.value,
          {
            textDecorationLine: underlineValue ? 'underline' : 'none',
          },
        ]}>
        {value}
      </Text>
    </View>
  );
};

const getChipStyles = (status: string) => {
  switch (status) {
    case 'New':
      return {
        containerStyle: {backgroundColor: COLORS.Gray3, paddingHorizontal: 15},
        txtStyles: {color: COLORS.Black},
      };
    case 'In Progress':
      return {
        containerStyle: {backgroundColor: COLORS.Golden},
        txtStyles: {color: COLORS.Black},
      };
    case 'Completed':
      return {
        containerStyle: {backgroundColor: COLORS.Green},
        txtStyles: {color: COLORS.Black},
      };
    case 'Canceled':
      return {
        containerStyle: {backgroundColor: COLORS.Red5},
        txtStyles: {color: COLORS.Black4},
      };
    default:
      return {
        containerStyle: {backgroundColor: COLORS.Gray3},
        txtStyles: {color: COLORS.Black},
      };
  }
};

const TaskDetails: React.FC<TaskDetailsProps> = ({navigation, route}) => {
  const {taskId,cameFrom} = route.params;
let Signature, Remarks=""
  const status = 'In Progress';
  const isCritical = true;

  const handleComplete = () => {
    // Handle the "Complete" action here
  };

  const handleCancel = () => {
    // Handle the "Cancel" action here
  };

  const backPressHandler = () => {
    const parentNavigation = navigation.getParent(); // Get the parent navigator

    if (parentNavigation && cameFrom=="agenda") {        
        parentNavigation.navigate('Home'); // Navigate to 'a'                
        navigation.reset({
            index: 0,
            routes: [{ name: 'Task' }], // Reset to the TaskList screen
        });
    }
    else{      
      navigation.reset({
          index: 0,
          routes: [{ name: 'Task' }], // Reset to the TaskList screen
      });
    }
};


  return (
    <View style={styles.container}>
      <Header
        title="Details"
        backButton
        backPress={backPressHandler}        
      />
      <StatusBar backgroundColor={COLORS.Gray4} />
      <ScrollView style={styles.screenBg}>
        <View style={[styles.row, {marginVertical: 16}]}>
          <Text style={styles.mainLabel}>Task No. {'65214'}</Text>
          <View style={styles.statusContainer}>
            {isCritical && (
              <Chip
                text={` Low `}
                dot
                containerStyle={{backgroundColor: COLORS.Pink}}
                txtStyles={{color: COLORS.Red1}}
                dotStyles={{backgroundColor: COLORS.Red1}}                
              />
            )}
            <Chip text={status} {...getChipStyles(status)} />
          </View>
        </View>
        <View style={[styles.row, {width: '100%'}]}>
          <View style={[styles.column, {width: '52%'}]}>
            <LabelValueRow label="Record No:" value="1120242" underlineValue />
            <LabelValueRow label="Squad:" value="Alpha" />
            <LabelValueRow label="Appt. ID:" value="9632" />
            <LabelValueRow label="Party Type:" value="Agent" />
          </View>
          <View style={[styles.column, {width: '48%'}]}>
            <LabelValueRow label="Record Type:" value="Load" />
            <LabelValueRow label="Assignee:" value="John Doe" />
            <LabelValueRow label="Appt Status:" value="New" />
            <LabelValueRow label="Client Ref No:" value="4578" />
          </View>
        </View>
        <Text style={styles.sectionTitle}>Date & Time</Text>
        <View style={[styles.row, {width: '100%'}]}>
          <View style={[styles.column, {width: '52%'}]}>
            <LabelValueRow label="Due Date:" value="05 Apr, 2024" />
            <LabelValueRow label="Appt Date:" value="05 Apr, 2024" />
            <LabelValueRow label="Check in:" value="05 Apr, 2024" />
            <LabelValueRow label="Started Date:" value="05 Apr, 2024" />
            <LabelValueRow label="Canceled Date:" value="05 Apr, 2024" />
            <LabelValueRow label="Duration:" value="---" />
          </View>
          <View style={[styles.column, {width: '48%'}]}>
            <LabelValueRow label="Estimated Duration:" value="12h" />
            <LabelValueRow label="Dock:" value="05 Apr, 2024" />
            <LabelValueRow label="Check out:" value="---" />
            <LabelValueRow label="Started Time:" value="12:00 AM" />
            <LabelValueRow label="Canceled Time:" value="12:00 AM" />
          </View>
        </View>
        <Text style={styles.sectionTitle}>Location</Text>
        <Text
          style={[
            styles.value,
            {textDecorationLine: 'underline', letterSpacing: 0.2},
          ]}>
          Lahore, PAK
        </Text>
        <Text style={styles.sectionTitle}>Notes</Text>
        <Text style={styles.value}>
          Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s, when an unknown printer.
        </Text>
        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>
          {Signature ? 'Signature' : 'Add Signature'}
        </Text>
        {Signature ? (
          <Text style={[styles.value, styles.signature, {textAlign: 'center'}]}>
            JohnDoe
          </Text>
        ) : (
          <>
            <Text style={styles.value}>
              Your signatures are important to us. So take a moment to add them
              <TouchableOpacity style={styles.addButton}>
                <Image source={Images.AddFilled} style={styles.addIcon} />
              </TouchableOpacity>
            </Text>
          </>
        )}
        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>
          {Remarks ? 'Remarks' : 'Add Remarks'}
        </Text>
        {Remarks ? (
          <Text style={styles.value}>
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer.
          </Text>
        ) : (
          <>
            <Text style={styles.value}>
              Your remarks are important to us. So take a moment to add them
              <TouchableOpacity style={styles.addButton}>
                <Image source={Images.AddFilled} style={styles.addIcon} />
              </TouchableOpacity>
            </Text>
          </>
        )}
        <View style={styles.divider} />
        <SwipeToStartTask onComplete={handleComplete} onCancel={handleCancel} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Gray4,
  },
  screenBg: {
    paddingHorizontal: 17,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 14,
    marginBottom: 7,
    textAlignVertical: 'center',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  column: {
    flexDirection: 'column',
    gap: 5,
  },
  mainLabel: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginRight: 3,
    color: COLORS.Gray2,
  },
  value: {
    fontSize: 13,
    fontWeight: '400',
    color: COLORS.Black,
    letterSpacing: 0.1,
  },
  statusContainer: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  critical: {
    backgroundColor: '#ffcccc',
    color: '#ff0000',
  },
  canceled: {
    backgroundColor: '#ffe6e6',
    color: '#cc0000',
  },
  signature: {
    fontFamily: 'Cursive',
    fontStyle: 'italic',
    fontSize: 25,
  },
  addButton: {
    width: 22,
    height: 18,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {height: 22, width: 22, marginTop: 12, marginLeft: 10},
  divider: {
    marginTop: 17,
    borderBottomColor: COLORS.Gray3,
    borderBottomWidth: 1.3,
  },
});

export default TaskDetails;
