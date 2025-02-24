import React, {useEffect} from 'react';
import {StatusBar, ImageBackground, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import Images from '../../assets/images';
import storageService from '../../utils/storageUtils';
import useAuthStore from '../../zustand/stores/authStore';

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const Splash: React.FC<SplashScreenProps> = ({navigation}) => {
  const {user} = useAuthStore();

  useEffect(() => {    
    if(navigation.canGoBack()){
      navigation.reset({
       routes: [      
        {name:'Splash'}    
       ]
      })
    }
    const timeout = setTimeout(async () => {
      try {
        const userToken = await storageService.getItem('userToken');
        if (userToken && user) {
          navigation.replace('Main');
        } else {
          navigation.replace('Login');
        }
      } catch (error) {
        navigation.replace('Login');        

      }
    }, 2000);
    return () => clearTimeout(timeout);
  }, [navigation, user]);

  return (
    <>
      <StatusBar backgroundColor={COLORS.Red6} />
      <ImageBackground
        style={[AppStyles.container, AppStyles.jCenterACenter]}
        source={Images.Splash}
        resizeMode="cover"
      />
    </>
  );
};

export default Splash;

const AppStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  jCenterACenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});




// import React, { useState } from 'react';
// import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
// import CalendarPicker from 'react-native-calendar-picker';
// import DropDownPicker from 'react-native-dropdown-picker';
// import { RichClanender } from '../../components/calendar';

// const MyModal: React.FC = () => {
//   const [isModalVisible, setModalVisible] = useState(false);
//   const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
//   const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
//   const [openMonth, setOpenMonth] = useState(false);
//   const [openYear, setOpenYear] = useState(false);
//   const [selectedMonth, setSelectedMonth] = useState(null);
//   const [selectedYear, setSelectedYear] = useState(null);

//   const months = [
//     { label: 'January', value: 0 },
//     { label: 'February', value: 1 },
//     { label: 'March', value: 2 },
//     { label: 'April', value: 3 },
//     { label: 'May', value: 4 },
//     { label: 'June', value: 5 },
//     { label: 'July', value: 6 },
//     { label: 'August', value: 7 },
//     { label: 'September', value: 8 },
//     { label: 'October', value: 9 },
//     { label: 'November', value: 10 },
//     { label: 'December', value: 11 },
//   ];

//   const years = Array.from({ length: 10 }, (_, i) => ({
//     label: `${2024 + i}`,
//     value: 2024 + i,
//   }));

//   const onDateChange = (date: Date, type: 'START_DATE' | 'END_DATE') => {
//     if (type === 'START_DATE') {
//       setSelectedStartDate(date);
//       setSelectedEndDate(null);
//     } else {
//       setSelectedEndDate(date);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={() => setModalVisible(true)}>
//         <Text>Open Modal</Text>
//       </TouchableOpacity>

//       <Modal visible={isModalVisible} animationType="slide">
//         <View style={styles.modalContainer}>
//           {/* Custom Header with Dropdowns */}
//           <View style={styles.header}>
//           <View style={{width:"36%"}}>
//             <DropDownPicker
//               open={openMonth}
//               value={selectedMonth}
//               items={months}
//               setOpen={setOpenMonth}
//               setValue={setSelectedMonth}
//               setItems={() => {}}
//               placeholder="Select Month"
//               style={[styles.style,{width:"80%"}]}
//               dropDownContainerStyle={styles.containerStyle}
//               tickIconStyle={styles.tickStyle}  
//             />
//             </View>
//             <View style={{width:"38%"}}>
//             <DropDownPicker
//               open={openYear}
//               value={selectedYear}
//               items={years}
//               setOpen={setOpenYear}
//               setValue={setSelectedYear}
//               setItems={() => {}}
//               placeholder="Select Year"
//               // style={styles.dropdown}
//               // dropDownContainerStyle={styles.dropdownContainer}
              
//               style={styles.style}
//               dropDownContainerStyle={styles.containerStyle}
//               tickIconStyle={styles.tickStyle}              
//             />
//             </View>
//           </View>

//           {/* Calendar Picker */}
//           {/* <CalendarPicker
//             startFromMonday={true}
//             allowRangeSelection={true}
//             minDate={new Date(2024, 0, 1)}
//             maxDate={new Date(2024, 11, 31)}
//             todayBackgroundColor="#f2e6ff"
//             selectedDayColor="#7300e6"
//             selectedDayTextColor="#FFFFFF"
//             onDateChange={onDateChange}
//             weekdays={['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']}
//             previousTitle="Previous"
//             nextTitle="Next"
//             headerWrapperStyle={styles.calendarHeader}
//             dayLabelsWrapper={{ style: styles.weekdaysWrapper }}
//             headerShown={false}
//           /> */}
//           <RichClanender />

//           {/* Buttons */}
//           <View style={styles.buttonContainer}>
//             <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
//               <Text>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
//               <Text>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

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

// export default MyModal;