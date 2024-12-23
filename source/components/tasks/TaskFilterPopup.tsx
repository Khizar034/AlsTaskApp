import { View, Text, TouchableOpacity, StyleSheet, Platform, ViewStyle, TextStyle, StyleProp, DimensionValue, Image, Modal, FlatList, } from 'react-native';
import React, { useEffect, useState } from 'react';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import Sign from '../sign';
import Divider from '../divider';
import Button from '../Button';

const sortingOptions=["Assigned (Newest first)","Assigned (Oldest first)","Priority (Low to Critical)","Priority (Critical to low)","Deadline (Latest to Oldest)","Deadline (Oldest to latest)"]
interface TaskFilterPopupProps {
    modalType?:string,
    modalVisible: boolean;
    handleClose: () => void;
    selectedSorting:string,
    modalStyle?: StyleProp<ViewStyle>;
    onSelect:(option:string)=>void,

    // AppModalTitle?: string;
    // AppModalDescription?: string;
    // outlinedRedButton?: boolean;
    // btnText?: string;
    // outlined?: boolean;
    // AppModalDescriptionComponent?: React.ComponentType;
}

export const TaskFilterPopup: React.FC<TaskFilterPopupProps> = ({
    modalType,
    modalVisible,
    handleClose,
    selectedSorting,
    modalStyle,
    onSelect,
   
}) => {
   const [sortValue,setSortValue]=useState(selectedSorting);
useEffect(()=>{
    setSortValue(selectedSorting)
},[modalVisible])

   
const sortClickHandler=()=>{
    onSelect(sortValue)
    handleClose()
}
    return (
        <Modal visible={modalVisible} transparent={true} animationType={modalType=="bottomSheet"?"fade":'slide'}>
            <View style={styles.centeredView}>
                <View style={[modalType=="bottomSheet"?styles.sheetView:styles.sidePopup, modalStyle]}>
                    <View style={{ position: 'relative',flex:1 }}>
                    <View style={[styles.rowSpaceBetweenCenter,{paddingHorizontal:10,marginBottom:10}]}>
                        <Text style={styles.title}>Filters</Text>
                        <TouchableOpacity onPress={handleClose}>
                        <Image source={Images.CrossOutlined} style={styles.filterImage} />
                        </TouchableOpacity>
                        </View>
                        <Divider color={COLORS.Gray3} />
                        <View style={{height:25}} />
                        <FlatList 
                        data={sortingOptions}
                        renderItem={({item,index})=>{
                            return (
                                <TouchableOpacity style={[styles.rowStartCenter,{paddingHorizontal:10,marginBottom:15}]} onPress={()=>{setSortValue(item)}}>
                        <Image source={sortValue==item?Images.RadioFilled:Images.Radio} style={styles.radioImg} />
                        <Text style={styles.option}>{item}</Text>
                        </TouchableOpacity>
                            )
                        }}
                        />
                        {/* buttons side by side */}
                        <View style={[{width:"100%",paddingHorizontal:10,position:'absolute',bottom:0,}]}>
                        <View style={styles.rowSpaceBetweenCenter}>
                        <Text style={[styles.title,{color:COLORS.Gray2}]}>Clear All</Text>
                        <Button title="Apply Filter" onPress={sortClickHandler} textStyle={{fontWeight:'500'}} btnStyle={{paddingHorizontal:modalType=="bottomSheet"?50:20}}/>
                        </View>
                        </View>
                        {/* <Sign /> */}
                    </View>
                </View>
            </View>
        </Modal>
    );
};


const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Optional: semi-transparent background for better focus
    },
    sheetView: {
        backgroundColor: COLORS.White,
        borderRadius: 20,
        padding: 5,
        width: '100%',
        height:'60%',
        paddingVertical: 15,
        // alignItems: 'fl',
    },
    sidePopup:{
        backgroundColor: COLORS.White,
        borderRadius: 20,
        padding: 5,
        width: '70%',
        height:'100%',
        paddingVertical: 15,
    },   
    title: {
        fontSize: 18,
        color: COLORS.Black,
        fontWeight: '500',        
    },
    option:{fontSize:14,color:COLORS.Black},
    rowSpaceBetweenCenter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    rowStartCenter: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' },
    rowStart:{ flexDirection: 'row', justifyContent: 'flex-start', },
    filterImage:{ height: 45, width: 45, },
    radioImg:{height:20,width:20,marginRight:10}
});
