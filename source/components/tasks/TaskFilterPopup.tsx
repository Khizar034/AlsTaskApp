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
  FlatList,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import Sign from '../sign';
import Divider from '../divider';
import Button from '../Button';
import ALSDropdown from '../dropdown';
import { capitalizeWords } from '../../utils/stringUtils';
const filtersArray = ['status', 'priority', 'recordType'];
const tasksFilterArray = ['priority','recordType',''];

interface TaskFilterPopupProps {
  modalType?: string;
  modalVisible: boolean;
  handleClose: () => void;
  selectedFilters: {status: string; priority: string; recordType: string};
  modalStyle?: StyleProp<ViewStyle>;
  cameFrom?:string, // i changed this
  onApplyFilter: (option: {
    status: string;
    priority: string;
    recordType: string;
  }) => void;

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
  selectedFilters,
  modalStyle,
  cameFrom,
  onApplyFilter,
}) => {
  const [filtersValue, setFiltersValue] = useState(selectedFilters);
  //    const [filtersValue,setFiltersValue]=useState({status:'',priority:'',recordType:''});
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  // useEffect(()=>{
  //     setFiltersValue(selectedFilters)
  // },[modalVisible])

  const applyFilterClickHandler = () => {
    console.log('filter value is ', filtersValue);
    onApplyFilter(filtersValue);
    handleClose();
  };
  const clearAllClickHanlder=()=>{
// Alert.alert("LogiTasks","Clear the Filters")
onApplyFilter({  
    status: '',
    priority:'',
    recordType:'',
})
  };

  const handleDropdownChange = (item: {
    type?: string;
    label: string | undefined;
    value: string;
  }) => {
    if (item?.type == 'status' ) {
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
  const getDropdownItems = (type: string) => {
    // console.log("type is ",type);
    
    switch (type) {
      case 'status':      
        return [
          {label: 'New', value: 'New'},
          {label: 'In Progress', value: 'InProgress'},
          {label: 'Completed', value: 'Completed'},
          {label: 'Canceled', value: 'Canceled'},
        ];
      case 'priority':      
        return [
          {label: 'High', value: 'High'},
          {label: 'Low', value: 'Low'},
          {label: 'Medium', value: 'Medium'},
          {label: 'Critical', value: 'Critical'},
        ];
      case 'recordType':      
        return [
          {label: 'Option 1', value: 'option1'},
          {label: 'Option 2', value: 'option2'},
          {label: 'Option 3', value: 'option3'},
        ];
      case 'sortBy':
        return [
          {label: ' 1', value: 'option1'},
          {label: ' 2', value: 'option2'},
          {label: ' 3', value: 'option3'},
        ];
      default:
        return [{label: '', value: ''}];
    }
  };
    const getDefaultValue=(item:string)=>{
      switch (item) {
        case 'status':        
          return filtersValue.status;
        case 'priority':        
          return filtersValue.priority;
        case 'recordType':        
          return filtersValue.recordType;       
        default:
          return ''
      }
      // return filtersValue[item];
    }
    const renderFilterItem=({ item, index }:{item:string,index:number})=>{
      return (
        <View style={{marginTop: 15}}>
        <Text style={styles.dropdownTitle}>{item=="recordType"?"Record Type":capitalizeWords(item)}</Text>
        <ALSDropdown
          key={item}
          items={getDropdownItems(item)}
          placeholder={`Select ${item}`}
          onChangeItem={handleDropdownChange}
          open={openDropdown === index}
          defaultValue={getDefaultValue(item)}
          type={item}
          //   setOpen={(open) => setOpenDropdown(open ? index : null)} // Set the open state
          setOpen={open => {
            if (open) {
              setOpenDropdown(index); // Open this dropdown and close others
            } else {
              setOpenDropdown(null); // Close dropdown
            }
          }}
          isLastIndex={index == filtersArray.length - 1}          
          zIndex={openDropdown === index ? 1000 - index : 1} // Assign higher zIndex to the active dropdown
        />
      </View>
      )
    }

  return (
    <Modal
      visible={modalVisible}
      transparent={true}
      animationType={modalType == 'bottomSheet' ? 'fade' : 'slide'}>
      <View style={styles.centeredView}>
        <View
          style={[
            modalType == 'bottomSheet' ? styles.sheetView : styles.sidePopup,
            modalStyle,
          ]}>
          <View style={{position: 'relative', flex: 1}}>
            <View
              style={[
                styles.rowSpaceBetweenCenter,
                {paddingHorizontal: 10, marginBottom: 10},
              ]}>
              <Text style={styles.title}>Filters</Text>
              <TouchableOpacity onPress={handleClose}>
                <Image
                  source={Images.CrossOutlined}
                  style={styles.filterImage}
                />
              </TouchableOpacity>
            </View>
            <Divider color={COLORS.Gray3} />
            {/* <View style={{height:5}} /> */}
            {/* {filtersArray.map((item: string, index: number) => (
              <View style={{marginTop: 15}}>
                <Text style={styles.dropdownTitle}>{item}</Text>
                <ALSDropdown
                  key={item}
                  items={getDropdownItems(item)}
                  placeholder={`Select ${item}`}
                  onChangeItem={handleDropdownChange}
                  open={openDropdown === index}
                  defaultValue={filtersValue[item]}
                  type={item}
                  //   setOpen={(open) => setOpenDropdown(open ? index : null)} // Set the open state
                  setOpen={open => {
                    if (open) {
                      setOpenDropdown(index); // Open this dropdown and close others
                    } else {
                      setOpenDropdown(null); // Close dropdown
                    }
                  }}
                  isLastIndex={index == filtersArray.length - 1}
                  zIndex={openDropdown === index ? 1000 - index : 1} // Assign higher zIndex to the active dropdown
                />
              </View>
            ))} */}
            <FlatList 
            data={cameFrom=="Tasks"?tasksFilterArray:filtersArray}
            keyExtractor={(item,index)=>item}
            renderItem={renderFilterItem}
            />
            {/* buttons side by side */}
            <View
              style={[
                {
                  width: '100%',
                  paddingHorizontal: 10,
                  position: 'absolute',
                  bottom: 20,
                },
              ]}>
              <View style={styles.rowSpaceBetweenCenter}>
                <TouchableOpacity onPress={clearAllClickHanlder}>
                <Text style={[styles.title, {color: COLORS.Gray2}]}>
                  Clear All
                </Text>
                </TouchableOpacity>
                <Button
                  title="Apply Filter"
                  onPress={applyFilterClickHandler}
                  textStyle={{fontWeight: '500'}}
                  btnStyle={{
                    paddingHorizontal: modalType == 'bottomSheet' ? 50 : 20,
                  }}
                />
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
    height: '62%',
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
    fontSize: 14,
    color: COLORS.Black,
    marginLeft: 11,
    marginBottom: 3,
    marginTop: 15,
  },
});
