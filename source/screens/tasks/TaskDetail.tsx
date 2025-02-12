import React,{useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {TaskStackParamList} from '../../navigation/navigationPropTypes';
import Header from '../../components/Header';
import COLORS from '../../utils/colors';
import Chip from '../../components/chip';
import Images from '../../assets/images';
import SwipeToStartTask from '../../components/swipeSlider';
import { useFocusEffect } from '@react-navigation/native';
import useTaskStore from '../../zustand/stores/tasksStore';
import dateUtils from '../../utils/dateUtils';
import Loader from '../../components/loader';
import { TaskSignaturePopup } from '../../components/tasks/TaskSinaturePopup';
import Toast from 'react-native-toast-message';
import { TaskRemarksPopup } from '../../components/tasks/TaskRmarksPopup';
import { convertToLowerCase } from '../../utils/stringUtils';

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



const TaskDetails: React.FC<TaskDetailsProps> = ({navigation, route}) => {
  const {taskId,cameFrom} = route.params;
  const [modalVisible,setModalVisible]=useState(false)
  const [remarksModalVisible,setRemarksModalVisible]=useState(false)
  const {isLoading,task,getTaskDetail,performOperation}=useTaskStore();
  const [Remarks,setRemarks]=useState(task?.remarks??'');
  const [signature,setSignature]=useState('');
  
  let mytaskStatus="inProgress"
  useEffect(()=>{ 
    const getDetail=()=>{
       getTaskDetail(taskId,()=>{
       console.log("task detail fetched.");       
     })     
   }   
  if(taskId){
    getDetail();
  }
  },[taskId])
  
let Signature=""
  const status = 'In Progress';
  const isCritical = true;

  const signatureHandler=(sign:string)=>{
setSignature(sign)
  }
  const getRequiredText=(status:string)=>{    
    return status=="New"?"Started":"Completed"
  }
  // const getRequiredStatus=(status:string)=>{    
  //   return status=="New"?"start":"Completed"
  // }
  const onStart=async()=>{
    console.log("task is ",task);
    
    const body={
    taskId:taskId,
    operation:convertToLowerCase(task.status)=="New"?"start":"", //start/complete/cancel/checkin/checkout.
    remarks:"Dummy remarks"
    }

   await performOperation(body,()=>{
      console.log("operation succeeded!");      
      Toast.show({
        type: 'success',
        text1: `Task Status Changed!`,
        text2: `Task No. ${taskId} ${getRequiredText(task.status)} Successfully! 👋`
      });
    })
  }

  const handleComplete = async() => {
    // Handle the "Complete" action here
  };

  const handleCancel = () => {
    // Handle the "Cancel" action here
  };

  const backPressHandler = () => {
    const parentNavigation = navigation.getParent(); // Get the parent navigator

    if (parentNavigation && cameFrom == 'agenda') {
      parentNavigation.navigate('Home'); // Navigate to 'a'
      navigation.reset({
        index: 0,
        routes: [{name: 'Task'}], // Reset to the TaskList screen
      });
    } else {
      navigation.reset({
        index: 0,
        routes: [{name: 'Task'}], // Reset to the TaskList screen
      });
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      {isLoading && <Loader loading={isLoading} />}
      <Header title="Details" backButton backPress={backPressHandler} />
      <StatusBar backgroundColor={COLORS.Gray4} />
      <ScrollView style={styles.screenBg}>
        <View style={[styles.row, {marginVertical: 16}]}>
          <Text style={styles.mainLabel}>Task No. {taskId}</Text>
          <View style={styles.statusContainer}>
            {isCritical && (
              <Chip
                text={task?.priority}
                dot
                containerStyle={{backgroundColor: COLORS.Pink}}
                txtStyles={{color: COLORS.Red1}}
                dotStyles={{backgroundColor: COLORS.Red1}}
              />
            )}
            <Chip text={task?.status}  />
          </View>
        </View>
        <View style={[styles.row, {width: '100%'}]}>
          <View style={[styles.column, {width: '52%'}]}>
            <LabelValueRow label="Record No:" value={task?.recordNo} underlineValue />
            <LabelValueRow label="Squad:" value={task?.squad ||"--"} />
            <LabelValueRow label="Appt. ID:" value={task?.appointmentId ||"--"} />
            <LabelValueRow label="Party Type:" value={task?.partyType ||"--"} />
          </View>
          <View style={[styles.column, {width: '48%'}]}>
            <LabelValueRow label="Record Type:" value={task?.recordType ||"--"} />
            <LabelValueRow label="Assignee:" value={task?.assignee ||"--"} />
            <LabelValueRow label="Appt Status:" value={task?.appointmentStatus ||"--"} />
            <LabelValueRow label="Client Ref No:" value={task?.clientRefNo ||"--"} />
          </View>
        </View>
        <Text style={styles.sectionTitle}>Date & Time</Text>
        <View style={[styles.row, {width: '100%'}]}>
          <View style={[styles.column, {width: '52%'}]}>
            <LabelValueRow label="Due Date:" value={task?.dueDate&&dateUtils.getRequiredDateFormat(task?.dueDate)||"--"} />
            <LabelValueRow label="Appt Date:" value={task?.appointmentDate&&dateUtils.getRequiredDateFormat(task?.appointmentDate)||"--"} />
            <LabelValueRow label="Check in:" value={task?.checkIn&&dateUtils.getRequiredDateFormat(task?.checkIn)||"--"} />
            <LabelValueRow label="Started Date:" value={task?.startedAt&&dateUtils.getRequiredDateFormat(task?.startedAt)||"--"} />
            <LabelValueRow label="Canceled Date:" value={task?.canceledAt&&dateUtils.getRequiredDateFormat(task?.canceledAt)||"--"} />
            <LabelValueRow label="Duration:" value={task?.taskDuration||"--"} />
          </View>
          <View style={[styles.column, {width: '48%'}]}>
            <LabelValueRow label="Estimated Duration:" value={task?.estimatedDuration||"--"} />
            <LabelValueRow label="Dock:" value={task?.dock || "---"} />
            <LabelValueRow label="Check out:" value={task?.checkOut || "--"} />
            <LabelValueRow label="Started Time:" value={task?.startedAt || "--"} />
            <LabelValueRow label="Canceled Time:" value={task?.canceledAt || "--"} />
          </View>
        </View>
        <Text style={styles.sectionTitle}>Location</Text>
        <Text
          style={[
            styles.value,
            {textDecorationLine: 'underline', letterSpacing: 0.2},
          ]}>
          {task?.location || "---"}
        </Text>
        <Text style={styles.sectionTitle}>Notes</Text>
        <Text style={styles.value}>
          {task?.notes ?? `Lorem Ipsum has been the industry's standard dummy text ever since the
          1500s, when an unknown printer.`}
        </Text>
        <View style={styles.divider} />
        <Text style={styles.sectionTitle}>
          {signature ? 'Signature' : 'Add Signature'}
        </Text>        
        {signature ? (
          <TouchableOpacity onPress={()=>{setModalVisible(true)}}>
          <Image
            resizeMode={"contain"}
            style={{ width: "100%",paddingTop:50,marginTop:5, height: 100 }}
            source={{ uri: signature }}
          />
          </TouchableOpacity>
        ) : (
          <>
            <Text style={styles.value}>
              Your signatures are important to us. So take a moment to add them
              <TouchableOpacity style={styles.addButton} onPress={()=>{setModalVisible(true)}}>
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
           {Remarks}
          </Text>
        ) : (
          <>
            <Text style={styles.value}>
            Your Remarks are important to us. So take a moment to add them
              <TouchableOpacity style={styles.addButton} onPress={()=>{setRemarksModalVisible(true)}}>
                <Image source={Images.AddFilled} style={styles.addIcon} />
              </TouchableOpacity>
            </Text>
          </>
        )}
        <View style={styles.divider} />
        <SwipeToStartTask onComplete={handleComplete} onCancel={handleCancel} onStart={onStart} />
        <TaskSignaturePopup 
        modalType='bottomSheet'
        modalVisible={modalVisible}
        text='Signature here'
        handleClose={()=>{setModalVisible(false)}}
        onOK={signatureHandler}
        />
        <TaskRemarksPopup 
        modalType='bottomSheet'
        modalVisible={remarksModalVisible}
        text='Add Remarks..'
        handleClose={()=>{setRemarksModalVisible(false)}}
        onSave={setRemarks}
        />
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
