import React, {useCallback, useEffect, useState,useLayoutEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  BackHandler,
} from 'react-native';
import * as stringUtils from '../../utils/stringUtils';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {TaskStackParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import Header from '../../components/Header';
import Chip from '../../components/chip';
import Images from '../../assets/images';
import SwipeToStartTask from '../../components/swipeSlider';
import {useFocusEffect} from '@react-navigation/native';
import useTaskStore from '../../zustand/stores/tasksStore';
import dateUtils from '../../utils/dateUtils';
import Loader from '../../components/loader';
import {TaskSignaturePopup} from '../../components/tasks/TaskSinaturePopup';
import Toast from 'react-native-toast-message';
import {TaskRemarksPopup} from '../../components/tasks/TaskRmarksPopup';
import {TASK_TYPE} from '../../assets/data/taskData';
import { StartTaskPopup } from '../../components/alertPopup';
import Geolocation from '@react-native-community/geolocation';
import { isTaskDoAble, operationAlertMessage, shouldShowCheckInOutButton } from '../../utils/taskUtils';
import { hp, normalize, wp } from '../../utils/responsiveUtils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {  recordTypeLabels} from "../../utils/taskUtils";
import ListEmptyMessage from '../../components/ListEmptyMessage';
import { useNavigation, getFocusedRouteNameFromRoute } from '@react-navigation/native';

type TaskDetailsProps = NativeStackScreenProps<TaskStackParamList, 'TasksDetail'>;

interface LabelValueRowProps {
  label: string;
  value: string;
  underlineValue?: boolean;
}

const LabelValueRow: React.FC<LabelValueRowProps> = ({ label, value, underlineValue }) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { textDecorationLine: underlineValue ? 'underline' : 'none' }]}>
        {value}
      </Text>
    </View>
  );
};

const TaskDetail: React.FC<TaskDetailsProps> = ({navigation, route}) => {
  const insets = useSafeAreaInsets();
  const {taskId, cameFrom} = route.params;
  const [modalVisible, setModalVisible] = useState(false);
  const [remarksModalVisible, setRemarksModalVisible] = useState(false);
  const {isLoading, task, getTaskDetail, performOperation,error} = useTaskStore();
  const [Remarks, setRemarks] = useState(task?.remarks?task?.remarksData : '');
  const [signature, setSignature] = useState(task?.signatureUrl??'');
  const [operationType,setOperationType]=useState('');
  const [confirmationVisible,setConfirmationVisible]=useState(false)
  const [time, setTime] = useState("[00:00:00 Hrs]");
  const [targetDate, setTargetDate] = useState<Date | null>(null)

  // resting on No click
  const [refresh, doRefresh] = useState(0);

  // let mytaskStatus = 'inProgress';
console.log("taskId ",taskId,task?.taskStatus);

  useEffect(() => {
    // console.log("task ",task,2,null);
    
    if (task?.checkIn) {
      setTargetDate(new Date(task.checkIn));
    }
  }, [task?.checkIn]);



  useLayoutEffect(() => {
    const parent = navigation.getParent();
    parent?.setOptions({
      tabBarStyle: { display: 'none' },
    });

    return () => {
      parent?.setOptions({
        tabBarStyle: undefined, // restore default
      });
    };
  }, [navigation]);

useFocusEffect(
    useCallback(() => {
      let interval: NodeJS.Timeout;

      if (targetDate) {
        interval = setInterval(() => {
          const now = new Date();
          const difference = now.getTime() - targetDate.getTime();
          const hours = Math.floor(difference / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);
          const formattedTime = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} Hrs`;
          setTime(formattedTime);
        }, 1000);
      }

      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }, [targetDate])
  );


  useEffect(() => {
    setSignature('');
    setRemarks('');
    setOperationType('');
    setConfirmationVisible(false)
    if (taskId) {
      getTaskDetail(taskId);
    }
  }, [taskId]);

  const signatureHandler = (sign: string) => {
    setSignature(sign);
    setModalVisible(false);
  };  
  const remarksHandler = (sign: string) => {
    setRemarks(sign);
    setRemarksModalVisible(false);
  };  

  const handleOperation = useCallback(async (operation: string) => {
    try {
      const position = await new Promise<any>((resolve, reject) => {
        Geolocation.getCurrentPosition(resolve, reject);
      });

      if(task?.signature==true && signature=='' && operation == 'completed') {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: `Please add signature before Complete the task.`,
        });

        return;
      }
      if(task?.remarks && !Remarks && operation == 'completed'){
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: `Please Add Remarks before Complete the task.`,
        });
        return
      }
// why i am getting task undefined when i comes first time in the screen
     
      
      const body = {
        taskId,
        operation,
        signatureUrl: signature,
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        remarks:Remarks,
      };

      await performOperation(body, () => {
        Toast.show({
          type: 'success',
          text1: 'Task Status Changed!',
          text2: `Task No. ${taskId} ${operation === 'checkin' ? 'Checked-In' : operation==='checkout' ? 'Checked-Out' : operation} Successfully! 👋`,
        });
      },
      ()=>{
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: `Unable to ${operation === 'checkin' ? 'Checked-In' : operation==='checkout' ? 'Checked-Out' : operation}. Please try again.`,
        });
      }
    
    );
    } catch (error) {
      console.error('Error performing operation:', error);    
    }
  }, [task, signature, Remarks, performOperation]);

  const onStartConfirm = useCallback(() => handleOperation('start'), [handleOperation]);
  const handleComplete = useCallback(() => handleOperation('completed'), [handleOperation]);
  const handleCancel = useCallback(() => handleOperation('cancel'), [handleOperation]);
  const checkInCheckoutHandler = useCallback(() => handleOperation(task?.checkIn ? 'checkout' : 'checkin'), [handleOperation, task?.checkIn]);

  const handleConfirmation=()=>{
    switch(operationType){
      case "start":
        onStartConfirm()
        break;
      case "completed":
        handleComplete()
        break;
      case "cancel":
        handleCancel();
        break;
      case "checkin":   
      checkInCheckoutHandler();
        break;
      case "checkout":
        checkInCheckoutHandler();
        break;
        default:          
          break;
    }
    setConfirmationVisible(false)
    
  }
  // const backPressHandler = () => {    
  //   try {
  //     const parentNavigation = navigation.getParent(); // Get the parent navigator
  //     if (parentNavigation && cameFrom === 'agenda') {        
  //         parentNavigation.navigate('Home');       
  //       navigation.reset({
  //         index: 0,
  //         routes: [{ name: 'TaskList' }],
  //       });
  //     } else {        
  //       navigation.goBack()       
  //     }
  //   } catch (error) {
  //     console.error('Navigation error:', error);
  //   }   
  // };
  const backPressHandler = () => {
    try {
      const parentNavigation = navigation.getParent();
  
      if (parentNavigation && cameFrom === 'agenda') {
        // Go directly to Home with TaskList inside (if nested)
        parentNavigation.reset({
          index: 0,
          routes: [{ name: 'Home', params: { screen: 'TaskList' } }],
        });
      } else {
        navigation.goBack();
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  
    return true; // prevent default
  };
  

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        return backPressHandler();
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      
    }, [cameFrom])
  );
  const checkInCheckoutClickHandler=useCallback(()=>{
    // if(task?.checkIn && task.status!=="In Progress")
    if(task?.checkIn && task.status!=="Completed" &&task.status!=="Cancelled")
    {
      operationAlertMessage("Please Complete the Task before Check-Out");
    }
    else{
      setOperationType(task?.checkIn ? 'checkout' : 'checkin')
      setTimeout(() => {
        setConfirmationVisible(true)
        
      }, 300);
    }
    },[task?.checkIn,task?.status])


    if(error){
        return(
          <View style={[styles.container,{paddingTop:insets.top,paddingBottom:insets.bottom}]}>
            <Header title={''} backButton backPress={()=>backPressHandler()}/>
      <SafeAreaView />      
          <ListEmptyMessage
          imageSource={Images.Empty}
          message="Error Getting Task Details!"
        />      
        </View>
        )
    }
  return (
    <View style={[styles.container,{paddingTop:insets.top,paddingBottom:insets.bottom}]}>
      <SafeAreaView />
      {isLoading && <Loader loading={isLoading} />}
      <Header title={task?.taskType===TASK_TYPE.APPOINTMENT && task?.name?.length>15?task?.name?.slice(0,12)+'...':task?.name ||''} backButton backPress={backPressHandler}
      RightComponent={()=>{                
        return task?.taskType===TASK_TYPE.APPOINTMENT && !task?.checkOut?(
          <TouchableOpacity style={[styles.checkInBtnStyle,task.checkIn&&styles.checkOutBtnStyle]} 
          onPress={checkInCheckoutClickHandler}>
                <Text
                  style={[styles.checkInBtnTxtStyle,task.checkIn&&styles.checkOutBtnTxtStyle,]}>
                  {task?.checkIn?'Check-Out':'Check-In'}
                </Text>
                {task?.checkIn &&<Text style={styles.checkOutBtnTxtStyle}>{time}</Text>}
              </TouchableOpacity>
        ):<></>
      }}
      />
      <StatusBar backgroundColor={COLORS.Gray4} />      
      <ScrollView style={[styles.screenBg,{paddingBottom:hp(9.15)}]} 
      removeClippedSubviews={false}
      showsVerticalScrollIndicator={false}
      >
        <View style={[styles.row, {marginVertical: hp(1.83)}]}>
          <Text style={styles.mainLabel}>Task No. {taskId}</Text>
          <View style={styles.statusContainer}>
              <Chip
                text={task?.priority?stringUtils.CapitalizeFirstLetter(task?.priority):''}
                dot
                containerStyle={{backgroundColor: COLORS.Pink}}                
              />
            <Chip text={task?.status?stringUtils.CapitalizeFirstLetter(task?.status):''} />
          </View>
        </View>
        <View style={[styles.row, {width: '100%'}]}>
          <View style={[styles.column, {width: '52%'}]}>
            <LabelValueRow
              label="Record No:"
              value={task?.recordNo}
              underlineValue
            />
            {task?.taskType == TASK_TYPE.MOVE &&(
              <>
              <LabelValueRow label="Trip Type:" value={task?.tripType || '--'} />
              <LabelValueRow label="Tookan Point:" value={task?.tookanPoint || '--'} />
              <LabelValueRow label="Trailer:" value={task?.trailer || '--'} />
              </>
            )}
            {task?.taskType !== TASK_TYPE.MOVE &&<LabelValueRow label="Squad:" value={task?.squad || '--'} />}
            {task?.taskType == TASK_TYPE.APPOINTMENT && (
              <LabelValueRow
                label="Appt. Ref. No:"
                value={task?.appointmentId || '--'}
              />
            )}
            <LabelValueRow
              label="Party Type:"
              value={task?.partyType || '--'}
            />
          </View>
          <View style={[styles.column, {width: '48%'}]}>
            <LabelValueRow
              label="Record Type:"
              value={recordTypeLabels[task?.recordType] || '--'}
            />
            {task?.taskType == TASK_TYPE.MOVE && (
              <>              
              <LabelValueRow label="Driver:" value={task?.driver || '--'} />
              <LabelValueRow label="Truck:" value={task?.truck || '--'} />
              <LabelValueRow label="Move Id:" value={task?.moveId || '--'} />
              </>
            )}
            {task?.taskType !== TASK_TYPE.MOVE &&<LabelValueRow label="Assignee:" value={task?.assignee || '--'} />}
            {task?.taskType == TASK_TYPE.APPOINTMENT && (
              <LabelValueRow
              label="Client Ref No:"
              value={task?.clientRefNo || '--'}
            />
            )}
            {task?.taskType == TASK_TYPE.APPOINTMENT && (<LabelValueRow label="Dock:" value={task?.dock || '---'} />)}            
          </View>
        </View>
        <Text style={styles.sectionTitle}>Date & Time</Text>
        {/* For Basic Task */}
        {task?.taskType==TASK_TYPE.BASIC &&(
        <View style={[styles.row, {width: '100%'}]}>
          <View style={[styles.column, {width: '70%'}]}>
            <LabelValueRow
              label="Due Date:"
              value={
                (task?.dueDate &&
                  dateUtils.getRequiredDateFormat(task?.dueDate)) ||
                '--'
              }
            />  
             <LabelValueRow
              label="Estimated Duration:"
              value={task?.estimatedDuration || '--'}
            />            
            <LabelValueRow
              label="Started At:"
              value={
                (task?.startedAt &&
                  dateUtils.getRequiredDateTimeFormat(task?.startedAt)) ||
                '--'
              }
            />
            <LabelValueRow
              label="Completed At:"
              value={
                (task?.completedAt &&
                  dateUtils.getRequiredDateTimeFormat(task?.completedAt)) ||
                '--'
              }
            />  
            <LabelValueRow
              label="Task Duration:"
              value={task?.taskDuration || '--'}
            />           
          </View>
          
        </View>)}
        {/* For Appointment Task */}
         {task?.taskType == TASK_TYPE.APPOINTMENT && (
              <View style={[styles.column,]}>
                <LabelValueRow
                  label="Appt. Started:"
                  value={
                    (task?.plannedStart?dateUtils.getRequiredDateTimeFormat(task?.plannedStart):'--')
                  }
                />
                <LabelValueRow
                  label="Appt. completed:"
                  value={
                    (task?.plannedEnd &&
                      dateUtils.getRequiredDateTimeFormat(task?.plannedEnd)) ||
                    '--'
                  }
                />
                <LabelValueRow
                  label="Appt. Duration:"
                  value={task?.estimatedDuration ||'--'}
                />
                {/* <LabelValueRow
                  label="Appt. Duration:"
                  value={task?.taskDuration ||'--'}
                /> */}
                <LabelValueRow
                  label="Check-in:"
                  value={
                    (task?.checkIn &&
                      dateUtils.getRequiredDateTimeFormat(task?.checkIn)) ||
                    '--'
                  }
                />                        
              <LabelValueRow
                label="Check-out:"                
                value={
                  (task?.checkOut &&
                    dateUtils.getRequiredDateTimeFormat(task?.checkOut)) ||
                  '--'
                }
              />
              <LabelValueRow
                label="Visited Duration:"
                value={task?.appointmentDuration||'--'}
              />
              <LabelValueRow
                label="Task Started:"
                value={
                  (task?.startedAt &&
                    dateUtils.getRequiredDateTimeFormat(task?.startedAt)) ||
                  '--'
                }
              />
              <LabelValueRow
                label={`Task ${task.canceledAt?'Canceled:':'completed:'}`}
                value={
                  task?.canceledAt?dateUtils.getRequiredDateTimeFormat(task.canceledAt) ||
                  '--':task?.completedAt?dateUtils.getRequiredDateTimeFormat(task?.completedAt):''                  
                }
              />
              <LabelValueRow
                label="Task Duration:"
                value={task?.taskDuration || '--'}
              />
            
            {/* <LabelValueRow
              label="Canceled Date:"
              value={
                (task?.canceledAt &&
                  dateUtils.getRequiredDateFormat(task?.canceledAt)) ||
                '--'
              }
            /> */}
              </View>
            )}
        {/* For Move Task */}
        {task?.taskType == TASK_TYPE.MOVE && (
              <View style={[styles.column,]}>
                <LabelValueRow
                  label="Planned Started:"
                  value={
                    (task?.plannedStart &&
                      dateUtils.getRequiredDateTimeFormat(task?.plannedStart)) ||
                    '--'
                  }
                />
                <LabelValueRow
                  label="Planned completed:"
                  value={
                    (task?.plannedEnd &&
                      dateUtils.getRequiredDateTimeFormat(task?.plannedEnd)) ||
                    '--'
                  }
                />
                <LabelValueRow
                  label="Planned Duration :"
                  value={task?.estimatedDuration ||'--'}
                />
                <LabelValueRow
                  label="Actual Started:"
                  value={
                    (task?.startedAt &&
                      dateUtils.getRequiredDateTimeFormat(task?.startedAt)) ||
                    '--'
                  }
                />
                <LabelValueRow
                  label="Actual completed:"
                  value={
                    (task?.completedAt &&
                      dateUtils.getRequiredDateTimeFormat(task?.completedAt)) ||
                    '--'
                  }
                />
                <LabelValueRow
                  label="Actual Duration :"
                  value={task?.taskDuration ||'--'}
                />
              </View>
            )}
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={[styles.column,]}>
            {task?.taskType==TASK_TYPE.APPOINTMENT && <LabelValueRow label="Entity" value={task?.entity || '---'} />}
            <LabelValueRow label="Location: " value={task?.location || '---'} underlineValue />
            </View>
            <View style={{flexDirection:'row',alignItems:'center'}}>                      
            </View>
        <Text style={styles.sectionTitle}>Notes</Text>
        <Text style={styles.value}>
          {task?.notes ??''}
        </Text>
        {
          task?.signature &&(
            <>
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>
              {signature|| task?.signatureUrl  ? 'Signature' : 'Add Signature'}
            </Text>
            {signature ||task?.signatureUrl ? (
              <TouchableOpacity
              disabled={task?.status==="Completed" || task?.status==="Canceled"}
                onPress={() => {
                  setModalVisible(true);
                }}>
                <Image
                  resizeMode={'contain'}
                  style={{width: '100%', paddingTop: hp(5.72), marginTop: hp(0.57), height: hp(11.44)}}
                  source={{uri: task?.signatureUrl?task?.signatureUrl:signature}}
                />
              </TouchableOpacity>
            ) : (
              <>
                <Text style={styles.value}>
                  Your signatures are important to us. So take a moment to add them
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                      setModalVisible(true);
                    }}>
                    <Image source={Images.AddFilled} style={styles.addIcon} resizeMode='contain'/>
                  </TouchableOpacity>
                </Text>
              </>
            )}            
            </>
          )
        }
        {
          task?.remarks &&(
            <>
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>
              {Remarks||task?.remarks ? 'Remarks' : 'Add Remarks'}
            </Text>
            {Remarks|| task?.remarksData ? (
              <TouchableOpacity
              disabled={task?.status==="Completed" || task?.status==="Canceled"}
               onPress={() => {
                setRemarksModalVisible(true);
              }}>
              <Text style={styles.value}>{task?.remarksData||Remarks}</Text>
              </TouchableOpacity>
            ) : (
              <>
                <Text style={styles.value}>
                  Your Remarks are important to us. So take a moment to add them
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                      setRemarksModalVisible(true);
                    }}>
                    <Image source={Images.AddFilled} style={styles.addIcon} resizeMode='contain'/>
                  </TouchableOpacity>
                </Text>
              </>
            )}
            <View style={styles.divider} />   
            </>
          )
        }
        <View style={{height:hp(11.44)}}/>
        <TaskSignaturePopup
          modalType="bottomSheet"
          key={taskId}
          modalVisible={modalVisible}
          text={signature}
          handleClose={() => {
            setModalVisible(false);
          }}
          onOK={signatureHandler}
          taskId={taskId}
        />
        <TaskRemarksPopup
          modalType="bottomSheet"
          modalVisible={remarksModalVisible}
          text="Add Remarks.."
          handleClose={() => {
            setRemarksModalVisible(false);
          }}
          onSave={remarksHandler}
          taskId={taskId}

        />
        <StartTaskPopup
          modalVisible={confirmationVisible}
          handleClose={() => {
            setConfirmationVisible(false)
          if(operationType=="start"){
            doRefresh(prev => prev + 1)
          }
          }}
          AppModalTitle={`Are you sure you want to ${operationType} this task?`} 
          // handleLogout={checkInCheckoutHandler}
          handleLogout={handleConfirmation}
                 />
        
      </ScrollView>            
      <View style={{position:'absolute',bottom:insets.bottom,width:'100%',paddingHorizontal:wp(3.73),alignSelf:'center'}}>
        {
          isTaskDoAble(task?.status) &&(            
            <SwipeToStartTask
            taskType={task?.taskType}
              onComplete={()=>{setOperationType("completed")
                setConfirmationVisible(true)
              }}             
              onCancel={()=>{setOperationType("cancel")
                setConfirmationVisible(true)
              }}              
              isCheckedIn={task?.checkIn?true:false}
              onStart={()=>{
                setOperationType("start")
                setConfirmationVisible(true)
              }}
              currentStatus={task?.status}              
              clearProgress={refresh}
            />            
          )
        }
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Gray4,
    position:'relative'
  },
  screenBg: {
    paddingHorizontal: wp(4.23),
    position:'relative',    
  },
  sectionTitle: {
    fontSize: normalize(16),
    fontWeight: '600',
    marginTop: hp(1.72),
    marginBottom: hp(1.14),
    textAlignVertical: 'center',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  column: {
    flexDirection: 'column',
    gap: 15,
  },
  mainLabel: {
    fontSize: normalize(20),
    fontWeight: 'bold',
  },
  label: {
    fontSize: normalize(12),
    fontWeight: '600',
    marginRight: wp(0.75),
    color: COLORS.Gray2,
  },
  value: {
    fontSize: normalize(12),
    fontWeight: '400',
    color: COLORS.Black,
    letterSpacing: 0.1,
  },
  statusContainer: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  status: {
    fontSize: normalize(12),
    fontWeight: 'bold',
    paddingHorizontal: wp(1.99),
    paddingVertical: hp(0.46),
    borderRadius: wp(1),
    marginLeft: wp(1.99),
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
    fontSize: normalize(25),
  },
  addButton: {
    width: wp(5.47),
    height: hp(2.06),
    borderRadius: wp(4.98),
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {height: hp(2.52), width: wp(5.47), marginTop: hp(1.37), marginLeft: wp(2.49)},
  divider: {
    marginTop: hp(1.95),
    borderBottomColor: COLORS.Gray3,
    borderBottomWidth: hp(0.15),
  },
  checkInBtnStyle:{
    alignSelf: 'center',
    paddingVertical: hp(1.14),
    // width: '50%',
    paddingHorizontal: wp(6.22),
    backgroundColor: COLORS.Red1,
    alignItems: 'center',
    borderRadius: wp(2.49)
  },
    checkOutBtnStyle:{
      paddingVertical: hp(0.57),
      // width: '50%',
      paddingHorizontal: wp(6.22),
      backgroundColor: COLORS.White,
      borderColor:COLORS.Red1,
      borderWidth:wp(0.5),
      alignItems: 'center',
      borderRadius: wp(2.49)
    },
    checkInBtnTxtStyle:{ fontSize: normalize(16), color: COLORS.White},
    checkOutBtnTxtStyle:{ fontSize: normalize(12), color: COLORS.Red1,fontWeight:'600'},
});

export default TaskDetail;
