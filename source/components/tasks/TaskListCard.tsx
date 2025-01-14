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
} from 'react-native';
import React, { useContext, useState, forwardRef, useImperativeHandle, useRef, ReactNode } from 'react';
import COLORS from '../../utils/colors';
import Chip from '../chip';
import dateUtils from "../../utils/dateUtils";
interface KeyValuesRowProps {
    keyLeft?: string,
    valueLeft?: string,
    keyRight?: string,
    valueRight?: string
}

const KeyValuesRow = ({ keyLeft, valueLeft, keyRight, valueRight }: KeyValuesRowProps) => {
    return (
        <View style={[styles.rowSpaceBetweenCenter,{marginTop:10}]}>
            <View style={[styles.rowStartCenter,{flex:1}]}>
                <Text style={[styles.value,{ color:COLORS.Gray2,}]}>{keyLeft} </Text>
                <Text style={styles.value}>{valueLeft} </Text>
            </View>
            <View style={[styles.rowEndCenter,{flex:1,}]}>
                <Text style={[styles.value,{ color:COLORS.Gray2,}]}>{keyRight} </Text>
                <Text style={styles.value}>{valueRight}</Text>
            </View>
        </View>
    )
}

export interface TaskListCardProp { 
    taskId: string,
    name: string,
    status: string,
    priority: string,
    recordType: string,
    recordNo: string,
    dueDate: string,
    
    onPress:()=>void }
const TaskListCard = ({ taskId,name,onPress,status,priority,recordType,recordNo,dueDate }: TaskListCardProp) => {

    return (
        <View style={styles.container}>
            <View style={styles.rowSpaceBetweenCenter}>
                <View style={{width:"49%"}}>
                <Text style={[styles.title,]}>{name}</Text>
                </View>
                <View style={[styles.rowSpaceBetweenCenter,]}>
                    <Chip text={priority} dot />
                    <Chip text={status} containerStyle={{backgroundColor:COLORS.Orange3}} txtStyles={{color:COLORS.Black,fontWeight:'500'}} />
                </View>
            </View>
                <KeyValuesRow keyLeft={'Task ID:'} valueLeft={taskId} keyRight='Due Date:' valueRight={dateUtils.getRequiredDateFormat(dueDate)} />
                <KeyValuesRow keyLeft='Record No:' valueLeft={recordNo} keyRight='Record Type:' valueRight={recordType}/>
                {/* <KeyValuesRow keyLeft='APPt Date:' valueLeft='12 Apr, 2024' keyRight='Appt Status:' valueRight='New'/> */}
                {/* <KeyValuesRow keyLeft='Chasis #:' valueLeft='685476' keyRight='Location:' valueRight='Lahore PAK'/> */}
                <View style={[styles.rowSpaceBetweenCenter,{marginTop:10}]}>
                    {
                        !dueDate?
                    <Chip text='Appt.ID: 54217' containerStyle={{backgroundColor:COLORS.Gray3,marginHorizontal:0}} txtStyles={{color:COLORS.Black,fontWeight:'500'}}/>: <View style={{height:8}}/>                       
                    }
                    <TouchableOpacity onPress={onPress}>
                    <Text style={styles.viewDetail}>View details</Text>
                    </TouchableOpacity>
                </View>                
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.White,
        borderRadius: 15,
        paddingHorizontal: 11,
        width: '96%',
        paddingVertical: 18,
        alignSelf: 'center'
        // alignItems: 'center',
    },
    rowSpaceBetweenCenter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    rowStartCenter: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
    rowEndCenter: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.Black,
        lineHeight: 24
    },   
    value:{
        fontSize:14,
        color:COLORS.Black2,
        fontWeight:'500'
    },
    viewDetail:{
        color:COLORS.Red1,
        fontSize:14,
        fontWeight:'500',
        textDecorationLine:'underline',
        textDecorationStyle:'double'        
    }
})
export default TaskListCard