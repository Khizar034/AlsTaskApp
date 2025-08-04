import {
  Image,
  ImageRequireSource,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, {
  useContext,
  useState,
  forwardRef,
  useImperativeHandle,
  useRef,
  ReactNode,
} from 'react';
import COLORS from '../../utils/colors';
import Chip from '../chip';
import dateUtils from '../../utils/dateUtils';
import {CapitalizeFirstLetter} from '../../utils/stringUtils';
import { TASK_TYPE } from '../../assets/data/taskData';
import { hp, normalize, wp } from '../../utils/responsiveUtils';
import {  recordTypeLabels} from "../../utils/taskUtils";
interface KeyValuesRowProps {
  keyLeft?: string;
  valueLeft?: string;
  keyRight?: string;
  valueRight?: string;
  rightStyle?:ViewStyle;
}

const KeyValuesRow = ({
  keyLeft,
  valueLeft,
  keyRight,
  valueRight,
  rightStyle
}: KeyValuesRowProps) => {
  return (
    <View style={[styles.rowSpaceBetweenCenter, {marginTop: hp(1.14),alignItems:(valueLeft.length>=8 ||valueRight.length>=8) ?'flex-start':'center'},]}>
      {/* valueLeft&&valueLeft?.length>=8&&{flexDirection:'column',alignItems:'flex-start'} */}
      <View style={[styles.rowStartCenter, {flex: 1,alignItems:valueLeft.length>=8?'flex-start':'center'}]}>
        <Text style={[styles.value, {color: COLORS.Gray2}]}>{keyLeft} </Text>
        <Text style={[styles.value,{width:valueLeft.length>=8?'68%':'auto',}]}>{valueLeft} </Text>
      </View>
      <View style={[styles.rowStartCenter, {flex: 1,alignItems:valueRight.length>=8?'flex-start':'center'},]}>
        <Text style={[styles.value, {color: COLORS.Gray2}]}>{keyRight} </Text>
        <Text style={[styles.value,{width:valueRight.length>=8?'67%':'auto',}]}>{valueRight}</Text>
      </View>
    </View>
  );
};

export type BaseTask = {
  taskId: string;
  taskType:"BASIC"|"APPOINTMENT"|"MOVE";
  name: string;
  status: string;
  priority: string;
  recordType: string;
  recordNo: string;
  dueDate: string;
  chasisNo: string|null;
  location?: string|null;
  tripType?:string|null;
  appointmentId?: string|null;
  appointmentStatus?: string;
  appointmentDate?:string;
  moveId?:string|null;
};
// type AppointmentTask = BaseTask & {  
//   appointmentId?: string;
//   appointmentStatus?: string;
//   appointmentDate?:string;
// };

// type VehicleTask = BaseTask & {  
//   chassisNo: string;
//   location: string;
//   tripType:string
// };

export type Task = BaseTask  ;

export interface TaskListCardProp {
  task: Task;
  onPress: () => void;
}

const TaskListCard = ({task,onPress}: TaskListCardProp) => {
  const {taskId,taskType,name,status,priority,recordType,recordNo,dueDate,appointmentId,appointmentDate,appointmentStatus,chasisNo,tripType,location,moveId}=task;

  const getRequiredData=(t_type:string)=>{
    switch(t_type){
      case TASK_TYPE.MOVE:
      return chasisNo||"---";
      case TASK_TYPE.APPOINTMENT:
        return appointmentDate?dateUtils.getRequiredDateFormat(appointmentDate):'---'
      default:
        return dateUtils.getRequiredDateFormat(dueDate)
    }   
  }
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={[styles.rowSpaceBetweenCenter, {width: '100%'}]}>
        <View style={{width: '56%'}}>
          <Text style={[styles.title]}>{name}</Text>
        </View>
        <View style={[styles.rowEndCenter, {width: '40%'}]}>
          <Chip text={CapitalizeFirstLetter(priority)} dot />
          <Chip
            text={CapitalizeFirstLetter(status)}
            containerStyle={{backgroundColor: COLORS.Orange3}}
            txtStyles={{color: COLORS.Black, fontWeight: '500'}}
          />
        </View>
      </View>
      <KeyValuesRow
        keyLeft={'Task ID:'}
        valueLeft={taskId}
        keyRight={taskType==TASK_TYPE.APPOINTMENT?"Appt. Date":taskType==TASK_TYPE.MOVE?'Chasis#':"Due Date:"}
        valueRight={getRequiredData(taskType)}
      />
      <KeyValuesRow
        keyLeft="Record No:"
        valueLeft={recordNo}
        keyRight="Record Type:"
        valueRight={recordTypeLabels[recordType]||'---'}
        // rightStyle={{width:'50%'}}
      />
            {/* {taskType === TASK_TYPE.APPOINTMENT && (
              <KeyValuesRow keyLeft='APPt Date:' valueLeft={dateUtils.getRequiredDateFormat(appointmentDate)} keyRight='Appt Status:' valueRight={appointmentStatus}/>)} */}
      {taskType==TASK_TYPE.MOVE&&(<KeyValuesRow keyLeft='Location:' valueLeft={location||'---'} keyRight='Trip Type:' valueRight={tripType||'---'}/>)}
      <View style={[styles.rowSpaceBetweenCenter, {marginTop: hp(1.14)}]}>
        {taskType!==TASK_TYPE.BASIC  ? (
          <Chip
            text={taskType==TASK_TYPE.APPOINTMENT?`Appt.ID: ${appointmentId||'--'}`:`Move ID: ${moveId||'---'}`}
            containerStyle={{
              backgroundColor: COLORS.Gray3,
              marginLeft: 0,
            }}
            txtStyles={{color: COLORS.Black, fontWeight: '500'}}
          />
        ) : (
          <View style={{height: hp(0.92)}} />
        )}
        <View>
          {/* <Text style={styles.viewDetail}>View details</Text> */}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.White,
    borderRadius: wp(3.73),
    paddingHorizontal: wp(2.99),
    width: '96%',
    paddingVertical: hp(2.06),
    alignSelf: 'center',
    // alignItems: 'center',
  },
  rowSpaceBetweenCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStartCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  rowEndCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  title: {
    fontSize: normalize(16),
    fontWeight: '600',
    color: COLORS.Black,
    lineHeight: hp(3),
  },
  value: {
    fontSize: normalize(12),
    color: COLORS.Black2,
    fontWeight: '500',
  },
  viewDetail: {
    color: COLORS.Red1,
    fontSize: normalize(14),
    fontWeight: '500',
    textDecorationLine: 'underline',
    textDecorationStyle: 'double',
  },
  chipContainerStyle:{
    backgroundColor: COLORS.Gray3,
    marginLeft: 0,
  },
  chipTextStyle:{
    color: COLORS.Black, fontWeight: '500'
  }
});
export default TaskListCard;
