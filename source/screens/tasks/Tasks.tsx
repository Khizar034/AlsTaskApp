import React, {useEffect, useMemo, useState,useRef, useCallback} from 'react';
import {
  Alert,
  FlatList,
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
import { hp, wp } from '../../utils/responsiveUtils';
import Sign from '../../components/sign';
import TextField from '../../components/TextField';
import { debounce } from '../../utils/performanceUtils';

const quickFilters = [
  'Today',
  'This Week',
  'Next Week',
  'This Month',
  'Custom',
];
const Tabs: string[] = ['New', 'In Progress', 'Completed', 'Canceled'];

type TasksScreenProps = NativeStackScreenProps<TaskStackParamList, 'Task'>;

const Tasks = ({navigation}: TasksScreenProps) => {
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

  const getTasks = async (search: string) => {
    const { dueFrom, dueTo, dateRange } = dateUtils.getRequiredDateRange(quickFilter);
    
    console.log("🛠 Fetching tasks with Quick Filter:", quickFilter);
    console.log("📅 Using Date Range:", dateRange);

    await TasksList(
      {
        userId: '4846669130204072129',
        dueFrom: quickFilter !== 'Custom' ? dueFrom.toString() : '',
        dueTo: quickFilter !== 'Custom' ? dueTo.toString() : '',
        searchFor: search,
        sortBy: sortBy,
        filters: filters,
      },
      () => {
        console.log('✅ API call succeeded with correct date range');
      },
    );
};

  useEffect(() => {    
      getTasks('');    
  }, [quickFilter, sortBy, filters, user]);

  const sortClickHandler = () => {
    setSortPopupVisible(true);
  };

  const getRequiredArray = (optionalValue?: string) => {    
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
        return isSelected ? Images.CancelledSelcted : Images.Cancelled;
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
            fontSize: 11,
            color: selectedTab == item ? COLORS.Red : COLORS.Black,
            fontWeight: selectedTab == item ? '500' : '400',
          }}>
          {item}
          <Text style={{fontSize: 8}}>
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

  const renderQuickFilters = ({item, index}: {item: string; index: number}) => {
    return (
      <TouchableOpacity onPress={() => setQuickFilter(item)}>
        <Chip
          text={item}
          containerStyle={{
            backgroundColor: quickFilter == item ? COLORS.Gray5 : COLORS.Gray3,
            marginRight: 6,
            marginLeft: 0,
            paddingHorizontal: 15,
            borderRadius: 10,
          }}
          txtStyles={{
            color: COLORS.Black,
            fontSize: 14,
            fontWeight: '500',
            marginVertical: 4,
          }}
        />
      </TouchableOpacity>
    );
  };

  const renderTasksList = ({
    item,
    index,
  }: {
    item: TaskListCardProp;
    index: number;
  }) => {
    return (
      <View style={{marginBottom: 8}}>
        <TaskListCard
          name={item.name}
          onPress={() => {
            navigation.navigate('TasksDetail', {taskId: item.taskId});
          }}
          status={item.status}
          priority={item.priority}
          recordType={item.recordType}
          recordNo={item.recordNo}
          dueDate={item.dueDate}
          taskId={item.taskId}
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
        <Text style={{color: '#000'}}>{item}:</Text>
        <Text style={{color: '#000'}}>{filters[item]}</Text>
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
  };

  return (
    <View style={styles.container}>
      <SafeAreaView />
      {isLoading && <Loader loading={isLoading} />}
      <View style={{height: 20}} />
      <View style={styles.rowSpaceBetweenCenter}>
      {/* {!isInputFocused &&<Text style={styles.title}>Tasks</Text>}         */}
      <Text style={styles.title}>Tasks</Text>
        <View style={styles.rowEndCenter}>       
          <TouchableOpacity onPress={() =>{                        
            // setInputFocused(!isInputFocused); 
            navigation.navigate("SearchTask",{
              quickFilter:quickFilter,
selectedTab:selectedTab
            })           
          }}>
            <Image
              source={Images.Search}
              style={[styles.filterImage]}
              resizeMode="contain"
            />
          </TouchableOpacity>
         
        {/* {isInputFocused ?(<View style={{width: !isInputFocused ? '85%' : '100%'}}>
          <TextField
          ref={inputRef}
            placeholder={'Search ID, Title'}
            value={searchTerm}
            onChangeText={text => {    

              setSearchTerm(text)
            }}
            rightIcon={Images.inputSearch}
            rightIconPress={() => {}}
            rowContainerStyle={{
              backgroundColor: 'transparent',
              paddingRight: 6,
            }}
            mainContainer={{paddingHorizontal: 10}}
            onFocus={() => setInputFocused(true)}
            onBlur={() => {setInputFocused(false);setSearchTerm("")}}
          />
        </View>):(
          <TouchableOpacity onPress={() =>{                        
            setInputFocused(!isInputFocused);            
          }}>
            <Image
              source={Images.Search}
              style={[styles.filterImage]}
              resizeMode="contain"
            />
          </TouchableOpacity>
          )} */}
          <TouchableOpacity onPress={filterClickHandler}>
            <Image source={Images.Filter} style={styles.filterImage} />
          </TouchableOpacity>
        </View>
      </View>
      <Text>{searchTerm}</Text>
      
      {!isInputFocused && (
        <>

      <View style={{marginTop: 10, marginBottom: 4}}>
        <FlatList
          data={Tabs}
          renderItem={renderTabItem}
          keyExtractor={item => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            width: wp("98%"),
            flexGrow: 0,
            gap: 5,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          initialNumToRender={4}
          maxToRenderPerBatch={3}
          windowSize={5}
        />
      </View>
     
          <View style={styles.quickFiltersContainer}>
            <FlatList
              data={quickFilters}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={renderQuickFilters}
              keyExtractor={item => item}
              initialNumToRender={5}
              maxToRenderPerBatch={3}
              windowSize={5}
            />
          </View>
          <Text style={[styles.title, {fontSize: 20}]}>
            {quickFilter !== 'Custom' &&
              dateUtils.getRequiredDateRange(quickFilter).dateRange}
          </Text>
          <View
            style={[
              styles.rowSpaceBetweenCenter,
              {marginVertical: 10, paddingHorizontal: 5},
            ]}>
            <Text style={styles.taskCountLabel}>
              {' '}
              {getRequiredArray()?.length} results found
            </Text>
            <TouchableOpacity
              style={styles.rowEndCenter}
              onPress={sortClickHandler}>
              <Text style={styles.taskCountLabel}>
                Sort By:<Text style={{color: COLORS.Black2}}>{sortBy} </Text>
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
                keyExtractor={(item, index) => item + index}
                renderItem={renderAppliedFilter}
                horizontal
                showsHorizontalScrollIndicator={false}
                initialNumToRender={5}
                maxToRenderPerBatch={3}
                windowSize={5}
              />
              <TouchableOpacity onPress={clearAllFilters}>
                <Text style={{color: COLORS.Black3, fontWeight: 500}}>
                  Clear All
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
      {getRequiredArray()?.length > 0 ? (
        <FlatList
          data={getRequiredArray()}
          renderItem={renderTasksList}
          keyExtractor={(item, index) =>
            item.taskId ? item.taskId : index.toString()
          }
          initialNumToRender={10}
          maxToRenderPerBatch={8}
          windowSize={10}
        />
      ) : (
        <ListEmptyMessage
          imageSource={Images.Empty}
          message="No record found!"
        />
      )}

      <TaskSortPopup
        modalVisible={sortPopupVisible}
        handleClose={() => {
          setSortPopupVisible(false);
        }}
        modalType="bottomSheet"
        selectedSorting={sortBy}
        onSelect={setSortBy}
      />
      <TaskFilterPopup
        modalVisible={filterPopupVisible}
        handleClose={() => {
          setFilterPopupVisible(false);
        }}
        cameFrom="Tasks"
        modalType="bottomSheet"
        // selectedSorting={sortBy}
        selectedFilters={filters}
        onApplyFilter={setFilters}
      />      
    </View>
  );
};

export default Tasks;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 5,
  },
  title: {
    fontSize: 24,
    color: COLORS.Black,
    fontWeight: '600',
    paddingLeft: 5,
  },  
  tab: {
    // height: 75,
    height: hp('9.3%'),
    // width: 90,
    width: wp('22.8%'),
    backgroundColor: COLORS.White,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabImage: {height: 28, width: 28},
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
  filterImage: {height: 40, width: 40, marginRight: 5},
  searchImg: {height: 20, width: 20, marginRight: 10},
  quickFiltersContainer: {paddingLeft: 6, marginVertical: 9},
  chevronImg: {height: 10, width: 10},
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
