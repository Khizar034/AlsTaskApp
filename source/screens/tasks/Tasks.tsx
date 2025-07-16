import React, {useEffect, useMemo, useState,useRef, useCallback} from 'react';
import {
  Alert,
  Dimensions,

  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Images from '../../assets/images';
import Chip from '../../components/chip';
import Loader from '../../components/loader';
import {TaskFilterPopup} from '../../components/tasks/TaskFilterPopup';
import TaskListCard, {
  TaskListCardProp,
} from '../../components/tasks/TaskListCard';
import {sortingOptions, TaskSortPopup} from '../../components/tasks/TaskSortPopup';
import {TaskStackParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import dateUtils from '../../utils/dateUtils';
import useAuthStore from '../../zustand/stores/authStore';
import useTaskStore, {AgendaFilterTypes} from '../../zustand/stores/tasksStore';
import ListEmptyMessage from '../../components/ListEmptyMessage';
import { hp, normalize, wp } from '../../utils/responsiveUtils';
import Sign from '../../components/sign';
import TextField from '../../components/TextField';
import { debounce } from '../../utils/performanceUtils';
import RangePicker from '../../components/RangePicker';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');
import {useTabLoading } from '../../navigation/tabs/TabLoadingContext';
import { FlatList } from "react-native-gesture-handler";


const quickFilters = [
  'Today',
  'This Week',
  'Next Week',
  'This Month',
  'Custom',
];
const Tabs: string[] = ['New', 'In Progress', 'Completed', 'Cancelled'];

type TasksScreenProps = NativeStackScreenProps<TaskStackParamList, 'Task'>;

const Tasks = ({navigation}: TasksScreenProps) => {
  const { setTabLoading } = useTabLoading();
  const [loading, setLoading] = useState(true);

  const [quickFilter, setQuickFilter] = useState('Today');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortPopupVisible, setSortPopupVisible] = useState(false);
  const [filterPopupVisible, setFilterPopupVisible] = useState(false);
  const [sortBy, setSortBy] = useState(sortingOptions[0]);
  const {user, LogoutUser} = useAuthStore();
  const inputRef=useRef<TextInput|null>(null);
  const {
    isLoading,
    error,
    TasksList,
    TaskFilters,
    taskSearchResult,
    newTasks,
    inProgressTasks,
    completedTasks,
    cancelledTasks,
  } = useTaskStore();
  const [filters, setFilters] = useState(TaskFilters);
  const [isInputFocused, setInputFocused] = useState(false);
  const [selectedTab, setSelectedTab] = useState('New');
// range picker states
const [isModalVisible, setModalVisible] = useState(false);
const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
const isFocused = useIsFocused();


// useEffect(() => {
//   setTabLoading('Task', true);
//   // Simulate async fetch
//   setTimeout(() => {
//     setTabLoading('Task', false);
//     setLoading(false);
//   }, 2000);
//   // Optionally clean up
//   return () => setTabLoading('Task', false);
// }, []);


const handleDateSelection = (startDate: Date | null, endDate: Date | null) => {
  if (startDate && endDate) {
    setSelectedStartDate(startDate);
    setSelectedEndDate(endDate);
    setQuickFilter('Custom'); // Set quickFilter to "Custom"

    // Calculate dueFrom and dueTo timestamps
    const dueFrom = startDate.getTime();
    const dueTo = endDate.getTime();

    // Trigger API call with the new date range
    getTasks(searchTerm, dueFrom, dueTo);
  }
};
const getTasks = async (search: string,dueFrom?: number, dueTo?: number) => {  
  // const { dueFrom, dueTo, dateRange } = dateUtils.getRequiredDateRange(quickFilter);
  
  // console.log("🛠 Fetching tasks with Quick Filter:", quickFilter);
  // console.log("📅 Using Date Range:", dateRange);

  await TasksList(
    {
      userId: user?.userId,
      dueFrom: dueFrom !== undefined
      ? dueFrom.toString() // Use custom dueFrom if provided
      : dateUtils?.getRequiredDateRange(quickFilter).dueFrom.toString(),
      dueTo:dueTo !== undefined
      ? dueTo.toString() // Use custom dueTo if provided
      : dateUtils.getRequiredDateRange(quickFilter).dueTo.toString(),
      searchFor: search,
      sortBy: sortBy,
      filters: filters,
    },
    () => {
      console.log('✅ API call succeeded with correct date range');
    },
  );

};

// useEffect(() => {
//   if (quickFilter !== 'Custom') {
//     getTasks(searchTerm); 
//   }
// }, [quickFilter]);


useEffect(() => {
  if (isFocused) {
    getTasks('');
  }
}, [isFocused]);

//   useEffect(() => {  
//       getTasks('');          
//   }, [ sortBy, filters, user]);

useEffect(() => {
  // Custom logic for quickFilter
  if (quickFilter !== 'Custom') {
    getTasks(searchTerm);
    return;
  }

  // For focus, sort, filters, or user
  if (isFocused || sortBy || filters || user) {
    getTasks('');
  }
  // Only triggers when any dependency changes
}, [quickFilter, isFocused, sortBy, filters, user]);

  const sortClickHandler = () => {
    setSortPopupVisible(true);
  };

  const getRequiredArray = (optionalValue?: string) => {  
    // console.log("optionalValue is ", optionalValue);
      
    switch (optionalValue || selectedTab) {
      case Tabs[0]: return newTasks;
      case Tabs[1]: return inProgressTasks;
      case Tabs[2]: return completedTasks;
      case Tabs[3]: return cancelledTasks;
      default: return [];
    }
  };

  const getRequiredImage = (item: string, isSelected: boolean) => {
    switch (item) {
      case Tabs[0]:
        return isSelected ? Images.NewSelected : Images.New;
      case Tabs[1]:
        return isSelected ? Images.InprogressSelected : Images.Inprogress;
      case Tabs[2]:
        return isSelected ? Images.CompletedSelected : Images.Completed;
      case Tabs[3]:
        return isSelected ? Images.cancelledSelected : Images.Cancelled;
      default:
        return Images.New;
    }
  };
  const renderTabItem = ({item, index}: {item: string; index: number}) => {
    return (
      <TouchableOpacity style={styles.tab} onPress={() => setSelectedTab(item)}>
        <Image
          source={getRequiredImage(item, selectedTab == item)}
          style={styles.tabImage}
          resizeMode="contain"
        />
        <Text
          style={{
            fontSize: width>600?normalize(12):normalize(11),
            color: selectedTab == item ? COLORS.Red : COLORS.Black,
            fontWeight: selectedTab == item ? '500' : '400',
          }}>
          {item}
          <Text style={{fontSize: width>600?normalize(10):normalize(8)}}>
            {` `}({getRequiredArray(item)?.length})
          </Text>
        </Text>
      </TouchableOpacity>
    );
  };

  const appliedFilterKeys = useMemo(() => {
    if (filters) {
      return Object.keys(filters).filter(key => filters[key] !== '');
    }
  }, [filters]);

  const filterClickHandler = () => {
    setFilterPopupVisible(true);
    // navigation.navigate('TasksDetail', {taskId: 'abc'});
  };

  const renderQuickFilters = ({ item, index }: { item: string; index: number }) => {
    if(selectedTab === 'Completed' && item === 'Next Week') return null
    return (
      <TouchableOpacity
        onPress={() => {
          if (item === 'Custom') {
            setModalVisible(true); // Open RangePicker modal
          } else {
            setQuickFilter(item); // Only update quickFilter state
          }
        }}>
        <Chip
          text={item}
          containerStyle={{
            backgroundColor: quickFilter === item ? COLORS.GrayChipSelectedBg : COLORS.GrayChipBg,
            marginRight: width>600?10:6,
            marginLeft: 0,
            paddingHorizontal: width>600?wp(6.22):wp(3.73),
            borderRadius: wp(2.49),
          }}
          txtStyles={{
            color: COLORS.Black,
            fontSize: width>600?normalize(18):normalize(14),
            fontWeight: '500',
            marginVertical: hp(0.46),
          }}
        />
      </TouchableOpacity>
    );
  };

  const renderTasksList = ({ item }: { item: TaskListCardProp['task'] }) => {
    // console.log("item ",item);
    
    return (
      <View style={{ marginBottom: 8 }}>
        <TaskListCard
          task={item}
          onPress={() => {
            navigation.navigate('TasksDetail', {taskId: item.taskId});
          }}
        />
      </View>
    );
  };

  const areFiltersEmpty = (filters: AgendaFilterTypes) => {
    if (filters) {
      return Object.values(filters).every(value => value === '');
    }
  };

  const renderAppliedFilter = ({
    item,
    index,
  }: {
    item: string;
    index: number;
  }) => {
    return (
      <View style={[styles.rowSpaceBetweenCenter, styles.filterChip]}>
        <Text style={{color: COLORS.Black2,fontWeight:'bold'}}>{item}:</Text>
        <Text style={{color: COLORS.Black2,fontWeight:'600'}}>{filters[item]}</Text>
        <TouchableOpacity
          onPress={() => {
            resetFilter(item);
            // here i wanna reset value to '' of the clicked filter
          }}>
          <Image
            source={Images.Cross}
            style={{height: 15, width: 15, marginLeft: 5}}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    );
  };

  const resetFilter = (filterKey: string) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [filterKey]: '', // Set the clicked filter's value to an empty string
    }));
  };

  const clearAllFilters = () => {
    setFilters({status: '', priority: '', recordType: ''}); // Reset all filters to empty strings
    setFilterPopupVisible(false);
  };

  return(
    <View>
      <Text>Tasks</Text>
    </View>
  )

//   return (
//     <View style={styles.container}>
//       <SafeAreaView />
//       {isLoading  && <Loader loading={isLoading} />}
//       <View style={{height: 20}} />
//       <View style={styles.rowSpaceBetweenCenter}>
//       {/* {!isInputFocused &&<Text style={styles.title}>Tasks</Text>}         */}
//       <Text style={styles.title}>Tasks</Text>
//         <View style={styles.rowEndCenter}>       
//           <TouchableOpacity onPress={() =>{                        
//             // setInputFocused(!isInputFocused); 
//             navigation.navigate("SearchTask",{
//               quickFilter:quickFilter,
// selectedTab:selectedTab
//             })           
//           }}>
//             <Image
//               source={Images.Search}
//               style={[styles.filterImage]}
//               resizeMode="contain"
//             />
//           </TouchableOpacity>
         
        
//           <TouchableOpacity onPress={filterClickHandler}>
//             <Image source={Images.Filter} style={styles.filterImage} resizeMode='contain'/>
//           </TouchableOpacity>
//         </View>
//       </View>
//       <Text>{searchTerm}</Text>
      
//       {!isInputFocused && (
//         <>

//       <View style={{marginTop: 10, marginBottom: 4}}>
//         <FlatList
//           data={Tabs}
//           renderItem={renderTabItem}
//           keyExtractor={(item,index) => item||index.toString()}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={{
//             width: wp("98%"),
//             flexGrow: 0,
//             gap: 5,
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}
//           initialNumToRender={4}
//           maxToRenderPerBatch={3}
//           windowSize={5}
//           removeClippedSubviews={true}
//         />
//       </View>
     
//           <View style={styles.quickFiltersContainer}>
//             <FlatList
//               data={quickFilters}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               renderItem={renderQuickFilters}
//               keyExtractor={(item,index) => item||index.toString()}
//               initialNumToRender={5}
//               maxToRenderPerBatch={3}
//               windowSize={5}
//               removeClippedSubviews={true}
//             />
//           </View>
//           <Text style={[styles.title, {fontSize: normalize(20)}]}>
//             {quickFilter !== 'Custom'
//           ? dateUtils.getRequiredDateRange(quickFilter).dateRange
//           : `${dateUtils.formatDate(selectedStartDate!)} - ${dateUtils.formatDate(selectedEndDate!)}`}
//           </Text>
//           <View
//             style={[
//               styles.rowSpaceBetweenCenter,
//               {marginVertical: 10, paddingHorizontal: 5},
//             ]}>
//             <Text style={styles.taskCountLabel}>
//               {' '}
//               {getRequiredArray()?.length} results found
//             </Text>
//             <TouchableOpacity
//               style={styles.rowEndCenter}
//               onPress={sortClickHandler}>
//               <Text style={styles.taskCountLabel}>
//                 Sort By:<Text style={{color: COLORS.Black2,fontWeight:'600'}}>{sortBy} </Text>
//               </Text>
//               <Image
//                 source={Images.ChevronDown}
//                 style={styles.chevronImg}
//                 resizeMode="contain"
//               />
//             </TouchableOpacity>
//           </View>
//           {!areFiltersEmpty(filters) && (
//             <View
//               style={[
//                 styles.rowSpaceBetweenCenter,
//                 {marginVertical: 10, paddingHorizontal: 5},
//               ]}>
//               <FlatList
//                 data={appliedFilterKeys || []}
//                 keyExtractor={(item, index) => item + index.toString()}
//                 renderItem={renderAppliedFilter}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 initialNumToRender={5}
//                 maxToRenderPerBatch={3}
//                 windowSize={5}
//                 removeClippedSubviews={true}
                
//               />
//               <TouchableOpacity onPress={clearAllFilters}>
//                 <Text style={{color: COLORS.DarkGray, fontWeight: 500}}>
//                   Clear all
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           )}
//         </>
//       )}
//       {getRequiredArray()?.length > 0 ? (
//         <FlatList
//           data={getRequiredArray()}
//           renderItem={renderTasksList}
//           keyExtractor={(item, index) => item?.taskId ? item?.taskId : index.toString()}          
//           initialNumToRender={10}
//           maxToRenderPerBatch={8}
//           windowSize={10}
//           removeClippedSubviews={true}
//         />
//       ) : (
//         <ListEmptyMessage
//           imageSource={Images.Empty}
//           message="No record found!"
//         />
//       )}

// <RangePicker
//         isVisible={isModalVisible}
//         onClose={() => setModalVisible(false)}
//         onDateSelection={handleDateSelection}
//         disableFutureDates={selectedTab === 'Completed'?true:false}
//       />
//       <TaskSortPopup
//         modalVisible={sortPopupVisible}
//         handleClose={() => {
//           setSortPopupVisible(false);
//         }}
//         modalType="bottomSheet"
//         selectedSorting={sortBy}
//         onSelect={setSortBy}
//       />
//       <TaskFilterPopup
//         modalVisible={filterPopupVisible}
//         handleClose={() => {
//           setFilterPopupVisible(false);
//         }}
//         cameFrom="Tasks"
//         modalType="bottomSheet"
//         // selectedSorting={sortBy}
//         selectedFilters={filters}
//         onApplyFilter={setFilters}
//         modalStyle={{height:"55%"}}
//         onClearFilter={clearAllFilters}

//       />      
//     </View>
//   );
};

export default Tasks;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 5,
  backgroundColor: COLORS.Gray4,
  },
  title: {
    fontSize: normalize(24),
    color: COLORS.Black,
    fontWeight: '600',
    paddingLeft: wp(1.24),
  },  
  tab: {
    // height: 75,
    height: hp('9.3%'),
    // width: 90,
    width: wp(width>600?'24%':'22.8%'),
    backgroundColor: COLORS.White,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabImage: {height: wp(6.97), width: wp(6.97)},
  taskCountLabel: {fontSize: normalize(14), color: COLORS.Gray2},
  rowSpaceBetweenCenter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowEndCenter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  rowStart: {flexDirection: 'row', justifyContent: 'flex-start'},
  // filterImage: {height: 40, width: 40, marginRight: 5},
  filterImage: {height: hp(5.15), width: hp(5.15), marginHorizontal: wp(1)},
  // searchImg: {height: 20, width: 20, },
  searchImg: {height: hp(5.15), width: hp(5.15)},
  quickFiltersContainer: {paddingLeft: wp(1.5), marginVertical: hp(1.14)},
  chevronImg: {height: wp(2.49), width: wp(2.49)},
  filterChip: {
    backgroundColor: COLORS.Gray3,
    marginRight: 7,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
  },
  // chipContainer:(quickFilter:string,item:string)=>({ backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3, marginLeft: 1, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 })
});