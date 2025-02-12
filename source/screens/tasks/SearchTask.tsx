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
import { BackButton } from '../../components/Button';

const quickFilters = [
  'Today',
  'This Week',
  'Next Week',
  'This Month',
  'Custom',
];
const Tabs: string[] = ['New', 'In Progress', 'Completed', 'Canceled'];

interface ISearchTaskProps {
    
}
type TasksScreenProps = NativeStackScreenProps<TaskStackParamList, 'SearchTask'>;
const SearchTask= ({navigation,route}:TasksScreenProps) => {
    // global states
  const {user, LogoutUser} = useAuthStore();
  const {
    isLoading,
    error,
    TasksList,    
    taskSearchResult,  
    TaskFilters  
  } = useTaskStore();

    // local states
    const {quickFilter,selectedTab}=route.params
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef=useRef();

  const getTasks = async (search: string) => {
    const { dueFrom, dueTo, dateRange } = dateUtils.getRequiredDateRange(quickFilter||'');
    
    console.log("🛠 Fetching tasks with Quick Filter:", quickFilter);
    console.log("📅 Using Date Range:", dateRange);

    await TasksList(
      {
        userId: '4846669130204072129',
        dueFrom: quickFilter !== 'Custom' ? dueFrom.toString() : '',
        dueTo: quickFilter !== 'Custom' ? dueTo.toString() : '',
        searchFor: search,
        sortBy: sortingOptions[0],
        filters: TaskFilters,
      },
      () => {
        console.log('✅ API call succeeded with correct date range');
      },
    );
};

  const debouncedGetTasks = useCallback(
    debounce((search: string) => {
      getTasks(search);
    }, 300),
    [getTasks],
  );

  useEffect(() => {    
        debouncedGetTasks(searchTerm);            
  }, [searchTerm]);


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

    return (
        <View style={styles.container}>
          <SafeAreaView />
          {/* {isLoading && <Loader loading={isLoading} />} */}
          <View style={{height: 20}} />
          <View style={styles.rowSpaceBetweenCenter}>          
            <View style={{width:"9%",alignItems:'flex-end'}}>
            <BackButton onPress={() => {navigation.goBack()}} />
            </View>
            <View style={{width:'88%'}}>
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
              />
            </View>
                                        
            {/* </View> */}
          </View>
          {/* <Text>{searchTerm}</Text>
          <Text>{quickFilter}</Text>
          <Text>{selectedTab}</Text> */}
          
         
          {taskSearchResult?.length > 0 ? (
            <FlatList
              data={taskSearchResult}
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
        </View>
      );
};

export default SearchTask;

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