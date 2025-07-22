
import { useIsFocused } from '@react-navigation/native';
import {
  NativeStackScreenProps
} from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Images from '../../assets/images';
import Chip from '../../components/chip';
import ListEmptyMessage from '../../components/ListEmptyMessage';
import Loader from '../../components/loader';
import RangePicker from '../../components/RangePicker';
import { TaskFilterPopup } from '../../components/tasks/TaskFilterPopup';
import TaskListCard, {
  TaskListCardProp,
} from '../../components/tasks/TaskListCard';
import { TaskSortPopup } from '../../components/tasks/TaskSortPopup';
import TextField from '../../components/TextField';
import {
  TabParamList
} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import dateUtils from '../../utils/dateUtils';
import { debounce } from '../../utils/performanceUtils';
import useAuthStore from '../../zustand/stores/authStore';
import useTaskStore, { AgendaFilterTypes } from '../../zustand/stores/tasksStore';
import { hp, normalize, wp } from '../../utils/responsiveUtils';
import storageService from '../../utils/storageUtils';
import { getDeviceId } from 'react-native-device-info';
import AgendaListSkeleton from "../../components/AgendaListSkeleton";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');
// type HomeScreenProps = NativeStackScreenProps<TabParamList, 'Home'>;

type HomeScreenProps = NativeStackScreenProps<TabParamList, 'Home'>;
// route: RouteProp<TabParamList, 'Home'>;

const quickFilters = [
  'Today',
  'This Week',
  'Next Week',
  'This Month',
  'Custom',
];

const Home = ({navigation}: HomeScreenProps) => {
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const [searchTerm, setSearchTerm] = useState('');
  const [quickFilter, setQuickFilter] = useState('Today');
  const [sortPopupVisible, setSortPopupVisible] = useState(false);
  const [filterPopupVisible, setFilterPopupVisible] = useState(false);
  const [sortBy, setSortBy] = useState('Assigned (Newest first)');
  // range picker states
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
  const {getNotifications,setFcmToken} = useTaskStore();

  const [isListRendering, setIsListRendering] = useState(false);


  // useEffect(() => {
  //   console.log('RERENDER:', { taskLoading, agendaTasksLength: agendaTasks?.length, hasFetched });
  // }, [taskLoading, agendaTasks, hasFetched]);

  useEffect(() => {
    if (!taskLoading && agendaTasks?.length > 0) {
      setIsListRendering(true);
      const timer = setTimeout(() => setIsListRendering(false), 5000); // Show skeleton for 500ms
      return () => clearTimeout(timer);
    } else {
      setIsListRendering(false);
    }
  }, [taskLoading, agendaTasks]);
  useEffect(()=>{
    const postToken=async()=>{
      const fcmToken = await storageService.getItem('fcmtoken');
      
      if(fcmToken){
        try {
          await setFcmToken(getDeviceId(),fcmToken)          
        } catch (error) {
          console.log('error in setting notification id or fCM TOKEN');          
        }
        // here set the fcm token
      }
    }
    const notificationCall=async()=>{
      await getNotifications()
    }
    
    postToken();
    if(isFocused){
      notificationCall();
    }
  },[])

  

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

  const {
    isLoading: userLoading,
    error: userDetailError,
    user,
    LogoutUser,
  } = useAuthStore();

  const {isLoading:taskLoading,hasFetched, error, logiTasks, AgendaFilters, agendaTasks} =
    useTaskStore();
  const [filters, setFilters] = useState(AgendaFilters);
  const [isInputFocused, setInputFocused] = useState(false);
  // show hide tab
  const [isVisible, setIsVisible] = useState(true);  
  
  const getTasks = async (search: string, dueFrom?: number, dueTo?: number) => {
    // console.log("filters from getTask method are ",filters);
    
    await logiTasks(
      {
        userId: user?.userId,
        dueFrom:
          dueFrom !== undefined
            ? dueFrom.toString() // Use custom dueFrom if provided
            : dateUtils.getRequiredDateRange(quickFilter).dueFrom.toString(),
        dueTo:
          dueTo !== undefined
            ? dueTo.toString() // Use custom dueTo if provided
            : dateUtils.getRequiredDateRange(quickFilter).dueTo.toString(),
        searchFor: search,
        sortBy: sortBy,
        filters: filters,
      },
      () => {
        // console.log('API call succeeded');
      },
    );
  };


  const debouncedGetTasks = useCallback(
    debounce((search: string) => {
      getTasks(search);
    }, 1000),
    [filters, sortBy, quickFilter] // include dependencies if needed
  );
  

  // useEffect(() => {
  //   if(isFocused){
  //     if (searchTerm) {
  //       debouncedGetTasks(searchTerm);
  //     } else {
  //       getTasks('');
  //     }
  //   }
  // }, [searchTerm, debouncedGetTasks, quickFilter && quickFilter!="Custom", sortBy, filters, user,isFocused]);

  useEffect(() => {
    if (quickFilter !== 'Custom') {
      getTasks(searchTerm); 
    }
  }, [quickFilter]);

  // useEffect(() => {
  //   // console.log("from useEffect of home ",filters);
  //   if (isFocused) {
  //     if (searchTerm?.length>=3) {
  //       debouncedGetTasks(searchTerm);
  //     } else {
  //       if(!searchTerm){
  //         getTasks('');
  //       }
  //       else{
  //         getTasks(searchTerm);
  //       }
  //     }
  //   }
  // }, [searchTerm, debouncedGetTasks, sortBy, filters, user, isFocused]); // Remove quickFilter from dependencies
  useEffect(() => {
    if (!isFocused) return;
  
    if (searchTerm.trim() === '') {
      // Immediately call if search is cleared
      getTasks('');
    } else if (searchTerm.trim().length >= 2) {
      // Use debounce for >=3 characters
      debouncedGetTasks(searchTerm.trim());
    }
  }, [searchTerm, debouncedGetTasks, isFocused]);
  

  const sortClickHandler = () => {
    setSortPopupVisible(true);
  };
  const appliedFilterKeys = useMemo(() => {
    return Object.keys(filters).filter(key => filters[key] !== '');
  }, [filters]);

  const filterClickHandler = () => {
    setFilterPopupVisible(true);
  };

  const renderQuikcFilters = ({ item, index }: { item: string; index: number }) => {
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
  
  const navigationHandler=(taskId:string)=>{
  //   navigation.reset({
  //     index: 0,
  //     routes: [{ name: 'TasksDetail' }],
  // });
  navigation.navigate('Tasks', {
    screen: 'TasksDetail', params: {
      taskId:taskId,
      cameFrom:'agenda'
    }
})
}

const renderAgendaList = ({ item }: { item: TaskListCardProp['task'] }) => {
  return (
    <View style={{ marginBottom: hp(0.69) }}>
      <TaskListCard
        task={item}
        onPress={() => navigationHandler(item.taskId)}
      />
      
    </View>
  );
};
  // checking for Object is empty (mean it's all keys have no value)
  const areFiltersEmpty = (filters: AgendaFilterTypes) => {
    return Object.values(filters).every(value => value === '');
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
        <Text style={{color: COLORS.Black2,fontWeight:'bold',fontSize:normalize(10)}}>{item}:</Text>
        <Text style={{color: COLORS.Black2,fontWeight:'600',fontSize:normalize(11)}}>{filters[item]}</Text>
        <TouchableOpacity
          onPress={() => {
            resetFilter(item);
          }}>
          <Image
            source={Images.Cross}
            style={{height: hp(1.72), width: wp(3.73), marginLeft: wp(1.24)}}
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
  };
  const sortSelectHandler = useCallback((value: string) => {
    if (sortBy !== value) {
        // console.log("inside sort Select handler");
        setSortBy(value);
    }
}, [sortBy]);


  return (
    <View style={[styles.container,{
      paddingTop: insets.top,
        // paddingBottom: insets.bottom,
    }]}>
      <SafeAreaView />
      {/* <StatusBar backgroundColor={COLORS.Gray4} /> */}
      <StatusBar barStyle="dark-content"  />
      {/* {taskLoading && <Loader loading={taskLoading} />}       */}
      <View style={{height: hp(2.29)}} />
      <View style={styles.rowStart}>
        <View style={{width: !isInputFocused ? width<600?'85%':'92%' : '100%'}}>
          <TextField
            placeholder={'Search ID, Title'}
            value={searchTerm}
            onChangeText={text => setSearchTerm(text)}
            rightIcon={Images.inputSearch}
            rightIconPress={() => {}}

            // rowContainerStyle={{
            //   backgroundColor: 'transparent',
            //   paddingRight: wp(1.49),
            // }}
            // mainContainer={{paddingHorizontal: wp(2.49)}}

            rowContainerStyle={styles.rowContainerStyle}
        textInputStyle={styles.textInputStyle}
        mainContainer={styles.mainContainer}
            onFocus={() => {
              setInputFocused(false)                         
          }        
          }
            onBlur={() => setInputFocused(false)}
          />
        </View>
        {!isInputFocused && (
          <TouchableOpacity onPress={filterClickHandler}>
            <Image source={Images.Filter} style={styles.filterImage}  resizeMode='contain'/>
          </TouchableOpacity>
        )}
      </View>
      {!isInputFocused && (
        <View>
          <Text style={styles.title}>Agenda</Text>
          <View style={styles.quickFiltersContainer}>
            <FlatList
              data={quickFilters}
              horizontal
              keyExtractor={(item,index) => item||index.toString()}
              renderItem={renderQuikcFilters}
              showsHorizontalScrollIndicator={false}
              initialNumToRender={3}
              maxToRenderPerBatch={3}
              windowSize={5}
              removeClippedSubviews={false}
            />
          </View>          
      <Text style={[styles.title, { fontSize: normalize(20) }]}>
        {quickFilter !== 'Custom'
          ? dateUtils.getRequiredDateRange(quickFilter).dateRange
          : `${dateUtils.formatDate(selectedStartDate!)} - ${dateUtils.formatDate(selectedEndDate!)}`}
      </Text>          
          <View
            style={[
              styles.rowSpaceBetweenCenter,
              {marginVertical: hp(1.14), paddingHorizontal: wp(1.24)},
            ]}>
            <Text style={styles.taskCountLabel}>
              {' '}
              {agendaTasks?.length} results found
            </Text>
            <TouchableOpacity
              style={styles.rowEndCenter}
              onPress={sortClickHandler}>
              <Text style={styles.taskCountLabel}>
              Sort By:<Text style={{color: COLORS.Black2,fontWeight:'600'}}>{sortBy} </Text>
              </Text>
              <Image
                source={Images.ChevronDown}
                style={styles.chevronImg}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          {!areFiltersEmpty(filters) && (
            <View
              style={[
                styles.rowSpaceBetweenCenter,
                {marginVertical: hp(1.14), paddingHorizontal: wp(1.24)},
              ]}>
              <FlatList
                data={appliedFilterKeys || []}
                keyExtractor={(item,index) => item||index.toString()}
                renderItem={renderAppliedFilter}
                horizontal
                showsHorizontalScrollIndicator={false}
              />
              <TouchableOpacity onPress={clearAllFilters}>
                <Text style={{color: COLORS.DarkGray, fontWeight: 500,fontSize:normalize(11)}}>
                  Clear all
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}


{taskLoading ? (
      <Loader loading={taskLoading} />
    ) : isListRendering ? (
      <AgendaListSkeleton count={8} /> // Show skeleton before list
    ) : agendaTasks && agendaTasks.length > 0 ? (
      <FlatList
        data={agendaTasks}
        renderItem={renderAgendaList}
        keyExtractor={item => item.taskId.toString()}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        windowSize={7}
        // other FlatList performance props
      />
    ) : (
      <ListEmptyMessage
      imageSource={Images.Empty}
      message="No record found!"
    />
    )}

{/* {!taskLoading && agendaTasks && agendaTasks.length > 0 && (
      <FlatList
      data={agendaTasks || []}
      renderItem={renderAgendaList}
      keyExtractor={(item) => item.taskId.toString()}
      initialNumToRender={10}
      maxToRenderPerBatch={5}
      windowSize={5}
      showsVerticalScrollIndicator={false}        
      extraData={sortBy}
      removeClippedSubviews={false}
    />
    )} */}

{/* {!taskLoading && agendaTasks && agendaTasks?.length === 0 && (
      <ListEmptyMessage
      imageSource={Images.Empty}
      message="No record found!"
    />
    )} */}
    
{/* {taskLoading ? (
  <Loader loading={taskLoading} />
) : agendaTasks
    ? agendaTasks.length > 0
      ? <FlatList
      data={agendaTasks || []}
      renderItem={renderAgendaList}
      keyExtractor={(item) => item.taskId.toString()}
      initialNumToRender={10}
      maxToRenderPerBatch={5}
      windowSize={5}
      showsVerticalScrollIndicator={false}        
      extraData={sortBy}
      removeClippedSubviews={false}
    />
      : <ListEmptyMessage
      imageSource={Images.Empty}
      message="No record found!"
    />
    : null
}  */}

  <RangePicker
        isVisible={isModalVisible}
        onClose={() => setModalVisible(false)}
        onDateSelection={handleDateSelection}
      />
      <TaskSortPopup
        modalVisible={sortPopupVisible}
        handleClose={() => {
          setSortPopupVisible(false);
        }}
        modalType="bottomSheet"
        selectedSorting={sortBy}
        onSelect={sortSelectHandler}
      />
      <TaskFilterPopup
        modalVisible={filterPopupVisible}
        handleClose={() => {
          setFilterPopupVisible(false);
        }}
        onClearFilter={clearAllFilters}
        modalType="bottomSheet"        
        selectedFilters={filters}
        onApplyFilter={setFilters}
      />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(1.24),
    // paddingTop:width>= 430?'8%':'6%',
    backgroundColor: COLORS.Gray4,
  },
  title: {
    fontSize: normalize(24),
    color: COLORS.Black,
    fontWeight: '600',
    paddingLeft: wp(2.49),
  },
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
  filterImage: {height: hp(5.15), width: hp(5.15), marginHorizontal: wp(1)},
  quickFiltersContainer: {paddingLeft: 6, marginVertical: hp(1.14)},
  chevronImg: {height: hp(1.14), width: wp(2.49)},
  filterChip: {
    backgroundColor: COLORS.Gray3,
    marginRight: wp(1.74),
    paddingVertical: hp(0.8),
    paddingHorizontal: wp(2.49),
    borderRadius: wp(2.49),
  },




  rowContainerStyle:{          
    backgroundColor:'transparent',
    borderColor: COLORS.Gray3,
    height: hp(5.72),
    borderRadius: wp(2.49),
    borderWidth: wp(0.25),              
  },
  textInputStyle:{
    // width: '80%',
    borderColor: COLORS.Black2,
    fontSize: normalize(12),
    height: hp(5.15),
paddingHorizontal: wp(3.73),
borderRadius: wp(2.49),
marginVertical: hp(0.57),
  },
  mainContainer:{
    // width: wp('42%'),
    height: hp(7.66),
    borderColor: COLORS.Black2,
  },
  titleStyle: {
    fontSize: normalize(14) 
},
  // chipContainer:(quickFilter:string,item:string)=>({ backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3, marginLeft: 1, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 })
});
