import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Image,
  TouchableOpacity,
  Alert,
  useWindowDimensions,
  Platform,
} from 'react-native';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import Images from '../assets/images';
import COLORS from '../utils/colors';
import Toast from 'react-native-toast-message';
import { operationAlertMessage } from '../utils/taskUtils';
import { TASK_TYPE } from '../assets/data/taskData';

interface SwipeToStartTaskProps {
  onComplete: () => void;
  onCancel: () => void;
  onStart: () => void;
  currentStatus:string;
  isCheckedIn:boolean,
  taskType:TASK_TYPE,
  clearProgress:any
}

const SwipeToStartTask: React.FC<SwipeToStartTaskProps> = ({
  onComplete,
  onCancel,
  onStart,
  currentStatus,
  isCheckedIn,
  taskType,
  clearProgress,
}) => {
  console.log("currentStatus",currentStatus);
  const {height, width} = useWindowDimensions();
  const translateX = useRef(new Animated.Value(0)).current;

  const onGestureEvent = Animated.event(
    [{nativeEvent: {translationX: translateX}}],
    {useNativeDriver: true},
  );

  const onHandlerStateChange = (event: any) => {
    const {state, translationX} = event.nativeEvent;

    if (state === State.END) {
      if (translationX > 250) {
        // setTaskStarted(true);
        onStart();
        Animated.timing(translateX, {
          toValue: Platform.OS == 'ios' ? width-70:290,
          duration: 300,
          useNativeDriver: true,
        }).start();
      } else {
        resetSwipe();
      }
    }
  };

  const resetSwipe = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    resetSwipe();
  }, [clearProgress]);

  const ActionButton: React.FC<{
    label: string;
    color: string;
    width: any;
    onPress: () => void;
  }> = ({label, color, width, onPress}) => (
    <TouchableOpacity
      style={[styles.actionButton, {backgroundColor: color, width: width}]}
      onPress={onPress}>
      <Text
        style={[
          styles.actionButtonText,
          {color: color === COLORS.Red1 ? COLORS.White : COLORS.Gray},
        ]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {currentStatus=="In Progress" ? (
        <View style={styles.successContainer}>
          <ActionButton
            label="Cancel"
            color={COLORS.White}
            width={'42%'}
            onPress={() => {
              if (taskType === TASK_TYPE.APPOINTMENT && !isCheckedIn) {
                operationAlertMessage("Please Check-In to Cancel the Task.");
              } else {
                onCancel();
              }
              resetSwipe();
            }}
          />
          <ActionButton
            label="Complete"
            width={'54%'}
            color={COLORS.Red1}
            onPress={() => {   
              if (taskType === TASK_TYPE.APPOINTMENT && !isCheckedIn) {
                operationAlertMessage("Please Check-In to Complete the Task.");
              } else {
                onComplete();
              }
              resetSwipe();              
            }}
          />
        </View>
      ) : (
        <View style={styles.swipeContainer}>
          <PanGestureHandler
            onGestureEvent={onGestureEvent}
            onHandlerStateChange={onHandlerStateChange}>
            <Animated.View
              style={[styles.swipeButton, {transform: [{translateX}]}]}>
              <Image source={Images.SwipeArrow} style={styles.swipeArrow} />
            </Animated.View>
          </PanGestureHandler>
          <Text style={styles.instructionText}>Swipe to Start this Task</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {    
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 25,    
  },
  successContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  swipeContainer: {
    flexDirection: 'row',
    width: '100%',
    height: 55,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: 'red',
    borderRadius: 10,
    alignItems: 'center',
    padding: 5,
    paddingHorizontal:0
  },
  swipeButton: {
    width: 45,
    height: 55,
    backgroundColor: 'red',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeArrow: {
    height: 33,
    width: 33,
  },
  instructionText: {
    flex: 1,
    color: 'red',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  actionButton: {
    height: 50,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '500',
  },
});

export default SwipeToStartTask;
