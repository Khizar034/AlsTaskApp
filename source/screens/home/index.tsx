
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import {
  RootStackParamList,
  TabParamList,
} from '../../navigation/navigationPropTypes';
import Images from '../../assets/images';
import TaskListCard, {  
  TaskListCardProp,
} from '../../components/tasks/TaskListCard';
import COLORS from '../../utils/colors';
import TextField from '../../components/TextField';
import {useState, useEffect, useMemo, useCallback} from 'react';
import Chip from '../../components/chip';
import dateUtils from '../../utils/dateUtils';
import {TaskFilterPopup} from '../../components/tasks/TaskFilterPopup';
import useAuthStore from '../../zustand/stores/authStore';
import {TaskSortPopup} from '../../components/tasks/TaskSortPopup';
import useTaskStore, {AgendaFilterTypes} from '../../zustand/stores/tasksStore';
import Loader from '../../components/loader';
import {debounce} from '../../utils/performanceUtils';
import storageService from '../../utils/storageUtils';
import {RouteProp, useIsFocused} from '@react-navigation/native';
import ListEmptyMessage from '../../components/ListEmptyMessage';
import RangePicker from '../../components/RangePicker';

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
  const [searchTerm, setSearchTerm] = useState('');
  const [quickFilter, setQuickFilter] = useState('Today');
  const [sortPopupVisible, setSortPopupVisible] = useState(false);
  const [filterPopupVisible, setFilterPopupVisible] = useState(false);
  const [sortBy, setSortBy] = useState('Assigned (Newest first)');
  // range picker states
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [selectedEndDate, setSelectedEndDate] = useState<Date | null>(null);
  const {getNotifications} = useTaskStore();

  useEffect(()=>{
    const notificationCall=async()=>{
      await getNotifications()
    }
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

  const isFocused = useIsFocused();
  const {
    isLoading: userLoading,
    error: userDetailError,
    user,
    LogoutUser,
  } = useAuthStore();

  const {isLoading, error, logiTasks, AgendaFilters, agendaTasks} =
    useTaskStore();
  const [filters, setFilters] = useState(AgendaFilters);
  const [isInputFocused, setInputFocused] = useState(false);
  // show hide tab
  const [isVisible, setIsVisible] = useState(true);

  const getTasks = async (search: string, dueFrom?: number, dueTo?: number) => {
    console.log("filters from getTask method are ",filters);
    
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
    [],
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

  useEffect(() => {
    console.log("from useEffect of home ",filters);
    if (isFocused) {
      if (searchTerm) {
        debouncedGetTasks(searchTerm);
      } else {
        getTasks(searchTerm);
      }
    }
  }, [searchTerm, debouncedGetTasks, sortBy, filters, user, isFocused]); // Remove quickFilter from dependencies

  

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
            paddingHorizontal: width>600?25:15,
            borderRadius: 10,
          }}
          txtStyles={{
            color: COLORS.Black,
            fontSize: width>600?24:14,
            fontWeight: '500',
            marginVertical: 4,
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
    <View style={{ marginBottom: 6 }}>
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
        <Text style={{color: COLORS.Black2,fontWeight:'bold'}}>{item}:</Text>
        <Text style={{color: COLORS.Black2,fontWeight:'600'}}>{filters[item]}</Text>
        <TouchableOpacity
          onPress={() => {
            resetFilter(item);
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
  };
  const sortSelectHandler = useCallback((value: string) => {
    if (sortBy !== value) {
        console.log("inside sort Select handler");
        setSortBy(value);
    }
}, [sortBy]);


  return (
    <View style={styles.container}>
      {/* <SafeAreaView /> */}
      <StatusBar backgroundColor={COLORS.Gray4} />
      {isLoading && <Loader loading={isLoading} />}
      <View style={{height: 20}} />
      <View style={styles.rowStart}>
        <View style={{width: !isInputFocused ? width<600?'85%':'92%' : '100%'}}>
          <TextField
            placeholder={'Search ID, Title'}
            value={searchTerm}
            onChangeText={text => setSearchTerm(text)}
            rightIcon={Images.inputSearch}
            rightIconPress={() => {}}
            rowContainerStyle={{
              backgroundColor: 'transparent',
              paddingRight: 6,
            }}
            mainContainer={{paddingHorizontal: 10}}
            onFocus={() => {
              setInputFocused(false)                         
          }        
          }
            onBlur={() => setInputFocused(false)}
          />
        </View>
        {!isInputFocused && (
          <TouchableOpacity onPress={filterClickHandler}>
            <Image source={Images.Filter} style={styles.filterImage} />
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
              keyExtractor={item => item}
              renderItem={renderQuikcFilters}
              showsHorizontalScrollIndicator={false}
              initialNumToRender={3}
              maxToRenderPerBatch={3}
              windowSize={5}
              removeClippedSubviews={false}
            />
          </View>          
      <Text style={[styles.title, { fontSize: 20 }]}>
        {quickFilter !== 'Custom'
          ? dateUtils.getRequiredDateRange(quickFilter).dateRange
          : `${dateUtils.formatDate(selectedStartDate!)} - ${dateUtils.formatDate(selectedEndDate!)}`}
      </Text>          
          <View
            style={[
              styles.rowSpaceBetweenCenter,
              {marginVertical: 10, paddingHorizontal: 5},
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
                {marginVertical: 10, paddingHorizontal: 5},
              ]}>
              <FlatList
                data={appliedFilterKeys || []}
                keyExtractor={item => item}
                renderItem={renderAppliedFilter}
                horizontal
                showsHorizontalScrollIndicator={false}
              />
              <TouchableOpacity onPress={clearAllFilters}>
                <Text style={{color: COLORS.DarkGray, fontWeight: 500}}>
                  Clear all
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
{
  agendaTasks?.length>0?(
      <FlatList
        data={agendaTasks || []}
        renderItem={renderAgendaList}
        keyExtractor={(item, index) => item.taskId || index.toString()}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        windowSize={5}
        showsVerticalScrollIndicator={false}        
        extraData={sortBy}
        removeClippedSubviews={false}
      />
  ):(
    <ListEmptyMessage
          imageSource={Images.Empty}
          message="No record found!"
        />
  )}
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
    paddingHorizontal: 5,
    paddingVertical:'5%',
    backgroundColor: COLORS.Gray4,
  },
  title: {
    fontSize: 24,
    color: COLORS.Black,
    fontWeight: '600',
    paddingLeft: 10,
  },
  taskCountLabel: {fontSize: 14, color: COLORS.Gray2},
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
  filterImage: {height: 45, width: 45, marginRight: 40},
  quickFiltersContainer: {paddingLeft: 6, marginVertical: 10},
  chevronImg: {height: 10, width: 10},
  filterChip: {
    backgroundColor: COLORS.Gray3,
    marginRight: 7,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  // chipContainer:(quickFilter:string,item:string)=>({ backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3, marginLeft: 1, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 })
});
