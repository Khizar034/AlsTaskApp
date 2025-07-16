import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ViewStyle,
  TextStyle,
  StyleProp,
  DimensionValue,
  Image,
  Modal,
  Alert,
  SafeAreaView,
  FlatList
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';

import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import Sign from '../sign';
import Divider from '../divider';
import Button from '../Button';
import ALSDropdown from '../dropdown';
import { capitalizeWords } from '../../utils/stringUtils';
import { hp, normalize, wp } from '../../utils/responsiveUtils';

const filtersArray = ['status', 'priority', 'recordType'];
const tasksFilterArray = ['priority', 'recordType', ''];

interface TaskFilterPopupProps {
  modalType?: string;
  modalVisible: boolean;
  handleClose: () => void;
  selectedFilters: {status: string; priority: string; recordType: string};
  modalStyle?: StyleProp<ViewStyle>;
  cameFrom?: string; // i changed this
  onApplyFilter: (option: {
    status: string;
    priority: string;
    recordType: string;
  }) => void;
  onClearFilter:()=>void
}

export const TaskFilterPopup: React.FC<TaskFilterPopupProps> = ({
  modalType,
  modalVisible,
  handleClose,
  selectedFilters,
  modalStyle,
  cameFrom,
  onApplyFilter,
  onClearFilter
}) => {
  const [filtersValue, setFiltersValue] = useState(selectedFilters);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [clearAll, setClearAll] = useState(false);

useEffect(() => {
  setFiltersValue(selectedFilters);
}, [selectedFilters]);


  const closeClickHandler=()=>{
    setOpenDropdown(null); // Close any open dropdowns
handleClose()
  }
  const applyFilterClickHandler = () => {
    console.log('filter value is ', filtersValue);
    onApplyFilter(filtersValue);
    setTimeout(() => {
      handleClose();      
    },150)
  };

  const clearAllClickHanlder = () => {

    onClearFilter()
    setFiltersValue({
      status: '',
      priority: '',
      recordType: '',
    });
    setClearAll(true);
    setOpenDropdown(null); // Close any open dropdowns
    setTimeout(() => {
      handleClose();      
    },150)
    
  };

  const handleDropdownChange = (item: {
    type?: string;
    label: string | undefined;
    value: string;
  }) => {
    if (item?.type == 'status') {
      setFiltersValue(prevState => ({
        ...prevState,
        status: item.value,
      }));
    }
    if (item?.type == 'priority') {
      setFiltersValue(prevState => ({
        ...prevState,
        priority: item.value,
      }));
    }
    if (item?.type == 'recordType') {
      setFiltersValue(prevState => ({
        ...prevState,
        recordType: item.value,
      }));
    }
    console.log('Selected item:', item);
    // Handle the selection as needed
  };
  // Cancelled
  const getDropdownItems = (type: string) => {
    switch (type) {
      case 'status':
        return [
          {label: 'New', value: 'New'},
          {label: 'In Progress', value: 'In Progress'},
          {label: 'Completed', value: 'Completed'},
          {label: 'Cancelled', value: 'Cancelled'},
        ];
      case 'priority':
        return [
          {label: 'Low', value: 'Low'},
          {label: 'Medium', value: 'Medium'},
          {label: 'High', value: 'High'},
          {label: 'Critical', value: 'Critical'},
        ];
      case 'recordType':
        return [
          {label: 'Quotations', value: 'quotations'},
          {label: 'Freight Shipments', value: 'freightShipment'},
          {label: 'Clearance Shipments', value: '	clearanceShipment'},
          {label: 'Transport Shipments', value: 'transportShipment'},
          {label: 'Other Shipments-Documents', value: 'otherShipmentDocumentation'},
          {label: 'Other Shipments-Transport ', value: 'otherShipmentTransport'},
          {label: 'Other Shipments-Warehouse ', value: 'otherShipmentWarehouse'},
          {label: 'Other Shipments-Customs ', value: 'otherShipmentCustoms'},
          {label: 'Carrier Release', value: 'carrierRelease'},
          {label: 'Carrier Booking', value: 'carrierBooking'},
          {label: 'Compliance', value: 'compliance'},
          {label: 'Declaration', value: 'declaration'},
          {label: 'SI', value: 'si'},
          {label: 'Loads', value: 'loads'},
        ];
      case 'sortBy':
        return [
          {label: ' 1', value: 'option1'},
          {label: ' 2', value: 'option2'},
          {label: ' 3', value: 'option3'},
        ];
      default:
        return [{label: ' 1', value: 'option1'}];
    }
  };

  const getDefaultValue = useCallback((item: string) => {
    // if (clearAll) {
    //   return '';
    // }
    switch (item) {
      case 'status':
        return filtersValue.status;
      case 'priority':
        return filtersValue.priority;
      case 'recordType':
        return filtersValue.recordType;
      default:
        return '';
    }
  },[filtersValue]);
  const getToRequiredMargin=(index:number)=>{
    if(Platform.OS==='ios'){
      return cameFrom=='Tasks' && openDropdown==index && index!=0?62:0
    }else{
      return cameFrom=='Tasks' && openDropdown==index && index!=0?40:10
    }    
  }

  const getRequiredMargin=(index:number)=>{
    if(Platform.OS==='ios'){
      return cameFrom!=='Tasks' && openDropdown==index?62:32
    }
    return 15;
  }
  const renderFilterItem = ({item, index}: {item: string; index: number}) => {
    return (
      <>
        {cameFrom == 'Tasks' && index == filtersArray.length - 1 ? null : (
          <View style={{marginBottom:getRequiredMargin(index),marginTop:getToRequiredMargin(index)}}>
            <Text style={styles.dropdownTitle}>
              {item == 'recordType' ? 'Record Type' : capitalizeWords(item)}
            </Text>
            <ALSDropdown
          //   dropDownContainerStyle={{
          //     borderColor: 'transparent',
          //     marginTop: 2,                            
          //     shadowColor: COLORS.GrayChipBg,
          //     shadowOffset: {
          //         width: 0,
          //         height: 1,
          //     },
          //     shadowOpacity: 0.54,
          //     shadowRadius: 10,
          //     elevation: 2,              
          // }} 
          // style={styles.style}
          dropDownContainerStyle={styles.dropDownContainerStyle}  
          labelStyle={styles.labelStyle}
          placeholderStyle={styles.labelStyle}
          listItemLabelStyle={styles.listItemLabelStyle}
              key={item}
              items={getDropdownItems(item)}
              placeholder={`Select ${item == 'recordType' ? 'Record Type' : capitalizeWords(item)}`}
              onChangeItem={handleDropdownChange}
              open={openDropdown === index}
            //   style={{
            //     borderColor: COLORS.GrayChipBg,
            // }}            
              defaultValue={getDefaultValue(item)===''?undefined:getDefaultValue(item)}
              type={item}
              setOpen={open => {
                if (open) {
                  setOpenDropdown(index); // Open this dropdown and close others
                } else {
                  setOpenDropdown(null); // Close dropdown
                }
              }}
              isLastIndex={index == filtersArray.length - 1}
              zIndex={openDropdown === index ? 1000 + index : -1} // Assign higher zIndex to the active dropdown
            />
          </View>
        )}
      </>
    );
  };

  return (
    <SafeAreaView>
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType={modalType == 'bottomSheet' ? 'fade' : 'slide'}>
      <View style={styles.centeredView}>
        <View
          style={[
            modalType == 'bottomSheet' ? styles.sheetView : styles.sidePopup,
            modalStyle, cameFrom == 'Tasks'&& modalType == 'bottomSheet'&& Platform.OS === 'ios' && {height: '45%'}
          ]}>          
            <View
              style={[
                styles.rowSpaceBetweenCenter,
                {paddingHorizontal: 10, marginBottom: 10},
              ]}>
              <Text style={styles.title}>Filters</Text>
              <TouchableOpacity onPress={closeClickHandler}>
                <Image
                  source={Images.CrossOutlined}
                  style={styles.filterImage}
                />
              </TouchableOpacity>
            </View>            
            <Divider color={COLORS.Gray3} />            
            {/* {cameFrom == 'Tasks'&& modalType == 'bottomSheet'&& <View style={{height: 20}} />} */}
            

            <FlatList
              data={cameFrom == 'Tasks' ? tasksFilterArray : filtersArray}
              keyExtractor={(item, index) => item}
              renderItem={renderFilterItem}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={false}
              // removeClippedSubviews={true}             
              />                                  
            <View style={[styles.rowSpaceBetweenCenter,{paddingHorizontal:10}]}>
              <TouchableOpacity onPress={clearAllClickHanlder}>              
                <Text style={[styles.title, {color: COLORS.Gray2}]}>
                  Clear all
                </Text>
              </TouchableOpacity>
              <Button
                title="Apply filter"
                onPress={applyFilterClickHandler}
                textStyle={{fontWeight: '500'}}
                btnStyle={{
                  paddingHorizontal: modalType == 'bottomSheet' ? 50 : 20,
                }}
              />                      
          </View>
        </View>
      </View>
    </Modal>
    </SafeAreaView>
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
    height: Platform.OS === 'ios' ? '58%' : '65%',
    paddingVertical: 15,
    // alignItems: 'fl',
  },
  sidePopup: {
    backgroundColor: COLORS.White,
    borderRadius: 20,
    padding: 5,
    width: '70%',
    height: '100%',
    paddingVertical: 15,
  },
  title: {
    fontSize: 18,
    color: COLORS.Black,
    fontWeight: '500',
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
  rowStart: {flexDirection: 'row', justifyContent: 'flex-start'},
  filterImage: {height: 45, width: 45},
  dropdownTitle: {
    fontSize: normalize(14),
    color: COLORS.Black,
    marginLeft: wp(2.5),
    marginBottom: hp(0.6),
    marginTop: hp(1.72),
  },









  style: {
    zIndex: -1,
    // borderColor: 'transparent',
    // backgroundColor: 'transparent',
    // width: wp(40),
    alignSelf: 'flex-end',
    // marginLeft: wp(-2),
    // marginRight: wp(-2),
},
dropDownContainerStyle: {
      borderColor: 'transparent',
      marginTop: 2,                            
      shadowColor: COLORS.GrayChipBg,
      shadowOffset: {
          width: 0,
          height: 1,
      },
      shadowOpacity: 0.54,
      shadowRadius: 10,
      elevation: 2,              
  },
tickIconStyle: {
    width: wp(4.98),
    height: wp(4.98),
    color: COLORS.Red,
},
labelStyle:{
    fontSize:normalize(12)
},
listItemLabelStyle:{
    fontSize:normalize(12),
    lineHeight:normalize(12)
},
});