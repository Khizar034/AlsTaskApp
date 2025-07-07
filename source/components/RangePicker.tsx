// import React, { useState } from 'react';
// import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
// import CalendarPicker from 'react-native-calendar-picker';
// import DropDownPicker from 'react-native-dropdown-picker';

// type RangePickerType={
//     isVisible:boolean,
//     startDate_selcted:string,
// }
// const RangePicker: React.FC<RangePickerType> = ({isVisible}) => {
//     const [isModalVisible, setModalVisible] = useState(isVisible);
//     const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
//     const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
//     const [openMonth, setOpenMonth] = useState(false);
//     const [openYear, setOpenYear] = useState(false);
//     const [selectedMonth, setSelectedMonth] = useState(null);
//     const [selectedYear, setSelectedYear] = useState(null);
  
//     const months = [
//       { label: 'January', value: 0 },
//       { label: 'February', value: 1 },
//       { label: 'March', value: 2 },
//       { label: 'April', value: 3 },
//       { label: 'May', value: 4 },
//       { label: 'June', value: 5 },
//       { label: 'July', value: 6 },
//       { label: 'August', value: 7 },
//       { label: 'September', value: 8 },
//       { label: 'October', value: 9 },
//       { label: 'November', value: 10 },
//       { label: 'December', value: 11 },
//     ];
  
//     const years = Array.from({ length: 10 }, (_, i) => ({
//       label: `${2024 + i}`,
//       value: 2024 + i,
//     }));
  
//     const onDateChange = (date: Date, type: 'START_DATE' | 'END_DATE') => {
//       if (type === 'START_DATE') {
//         setSelectedStartDate(date);
//         setSelectedEndDate(null);
//       } else {
//         setSelectedEndDate(date);
//       }
//     };
  
//     return (
//       <View style={styles.container}>
//         {/* MOVE THIS INTO PARENT COMPONENT */}
//         <View>

//         </View>
  
//         <Modal visible={isModalVisible} animationType="slide">
//           <View style={styles.modalContainer}>
//             {/* Custom Header with Dropdowns */}
//             {/* <View style={styles.header}>
//             <View style={{width:"36%"}}>
//               <DropDownPicker
//                 open={openMonth}
//                 value={selectedMonth}
//                 items={months}
//                 setOpen={setOpenMonth}
//                 setValue={setSelectedMonth}
//                 setItems={() => {}}
//                 placeholder="Select Month"
//                 style={[styles.style,{width:"80%"}]}
//                 dropDownContainerStyle={styles.containerStyle}
//                 tickIconStyle={styles.tickStyle}  
//               />
//               </View>
//               <View style={{width:"38%"}}>
//               <DropDownPicker
//                 open={openYear}
//                 value={selectedYear}
//                 items={years}
//                 setOpen={setOpenYear}
//                 setValue={setSelectedYear}
//                 setItems={() => {}}
//                 placeholder="Select Year"
//                 // style={styles.dropdown}
//                 // dropDownContainerStyle={styles.dropdownContainer}
                
//                 style={styles.style}
//                 dropDownContainerStyle={styles.containerStyle}
//                 tickIconStyle={styles.tickStyle}              
//               />
//               </View>
//             </View> */}
    
//             {/* Calendar Picker */}
//             <CalendarPicker
//               startFromMonday={true}
//               allowRangeSelection={true}
//               minDate={new Date(2025, 0, 1)}
//               maxDate={new Date(2025, 11, 31)}
//               todayBackgroundColor="#f2e6ff"
//               selectedDayColor="#7300e6"
//               selectedDayTextColor="#FFFFFF"
//               onDateChange={onDateChange}
//               weekdays={['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']}
//               previousTitle="Previous"
//               nextTitle="Next"
//               headerWrapperStyle={styles.calendarHeader}
//               dayLabelsWrapper={{ style: styles.weekdaysWrapper }}
//               headerShown={false}
//             />
//             {/* <RichClanender /> */}
  
//             {/* Buttons */}
//             <View style={styles.buttonContainer}>
//               <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
//                 <Text>Cancel</Text>
//               </TouchableOpacity>
//               <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
//                 <Text>Apply</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>
//       </View>
//     );
//   };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     flex: 1,
//     padding: 20,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     // marginBottom: 20,
//     // display:'none'
//     marginBottom:100
//   },
//   dropdown: {
//     flex: 1,
//     marginHorizontal: 5,
//   },
//   dropdownContainer: {
//     borderColor: '#ccc',
//   },
//   calendarHeader: {
//     borderBottomWidth: 0, // Remove border at the top of weekdays
//   },
//   weekdaysWrapper: {
//     borderTopWidth: 0, // Remove border at the bottom of weekdays
//     borderBottomWidth: 0,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   button: {
//     padding: 10,
//     backgroundColor: '#ddd',
//     borderRadius: 5,
//   },
//   style: {
//     width: '70%',
//     borderColor: 'transparent',
//     backgroundColor: "transparetn",
//     marginTop: 5,
// },
// containerStyle: {
//     borderColor: 'transparent',
//     marginTop: 7,
//     // width: '56%',
//     width: '45%',

//     // Add other styles as needed
// },
// tickStyle: {
//     width: 30,
//     height: 30,
//     color: 'red',
// }

// });

// export default RangePicker;

import React, { useState,useRef } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import COLORS from '../utils/colors';
import { tr } from 'date-fns/locale';
import { hp, normalize, wp } from '../utils/responsiveUtils';

type RangePickerType = {
  isVisible: boolean;
  onClose: () => void;
  onDateSelection: (startDate: Date | null, endDate: Date | null) => void;
  disableFutureDates?:boolean;
};

const RangePicker: React.FC<RangePickerType> = ({ isVisible, onClose, onDateSelection,disableFutureDates }) => {
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
  const ref=useRef<CalendarPicker|null>(null);
  const onDateChange = (date: Date, type: 'START_DATE' | 'END_DATE') => {
    if (type === 'START_DATE') {
      setSelectedStartDate(date);
      setSelectedEndDate(null);
    } else {
      setSelectedEndDate(date);
    }
  };

  const handleApply = () => {
    onDateSelection(selectedStartDate, selectedEndDate);
    setTimeout(() => {
      onClose(); // Close the modal      
    }, 150);
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true} // Make the modal backdrop transparent
    >
      {/* Transparent backdrop */}
      <View style={styles.backdrop}>
        {/* White background for the calendar picker */}
        <View style={styles.modalContent}>
          <CalendarPicker
            startFromMonday={true}
            allowRangeSelection={true}
            // allowBackwardRangeSelection={disableFutureDates?true:false}
            // minDate={new Date(2025, 0, 1)}
            maxDate={disableFutureDates ? new Date() : new Date(2025, 11, 31)}
            todayBackgroundColor="#f2e6ff"
            selectedDayColor="#7300e6"
            selectedRangeStartStyle={{backgroundColor:COLORS.Red1}}
            selectedRangeStyle={{backgroundColor:COLORS.Red2}}
            selectedRangeEndStyle={{backgroundColor:COLORS.Red1}}
            // selectedDayTextColor="#FFFFFF"
            onDateChange={onDateChange}
            weekdays={['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']}
            previousTitle="Previous"
            nextTitle="Next"
            ref={ref}
            headerWrapperStyle={styles.calendarHeader}
            // dayLabelsWrapper={{ style: styles.weekdaysWrapper }}
            // headerShown={false}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button,]} onPress={onClose}>
              <Text style={[styles.buttonText,{color:COLORS.Black,}]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button,{backgroundColor:COLORS.Red1,}]} onPress={handleApply}>
              <Text style={[styles.buttonText,{color:COLORS.White,}]}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent backdrop
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white', // White background for the calendar picker
    borderRadius: wp(2.49),
    padding: wp(4.98),
    width: '95%', // Adjust width as needed
  },
  calendarHeader: {
    borderBottomWidth: 0,
  },
  weekdaysWrapper: {
    borderTopWidth: 0,
    borderBottomWidth: 0,
  },
  buttonContainer: {    
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap:10,
    marginTop: hp(3.43),
  },
  button: {
    padding: wp(2.49),
    backgroundColor: '#ddd',
    borderRadius: wp(1.24),
    
  },
  buttonText:{marginHorizontal:wp(4.98),fontWeight:'500',fontSize:normalize(12)},
});

export default RangePicker;