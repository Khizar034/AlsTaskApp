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
import Loader from '../../components/loader';
import TaskListCard, {
  TaskListCardProp,
} from '../../components/tasks/TaskListCard';
import {TaskStackParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import dateUtils from '../../utils/dateUtils';
import useAuthStore from '../../zustand/stores/authStore';
import useTaskStore, {AgendaFilterTypes} from '../../zustand/stores/tasksStore';
import debounce from 'lodash.debounce';
import { hp, wp } from '../../utils/responsiveUtils';
import TextField from '../../components/TextField';
import { BackButton } from '../../components/Button';
import { sortingOptions } from '../../components/tasks/TaskSortPopup';
import { useSafeAreaInsets } from 'react-native-safe-area-context';



const quickFilters = [
  'Today',
  'This Week',
  'Next Week',
  'This Month',
  'Custom',
];
const Tabs: string[] = ['New', 'In Progress', 'Completed', 'Cancelled'];

const rawData=['a','b','c'];
interface ISearchTaskProps {
    
}
type TasksScreenProps = NativeStackScreenProps<TaskStackParamList, 'SearchTask'>;
const SearchTask = ({ navigation, route }: TasksScreenProps) => {
  const insets = useSafeAreaInsets();

  const {    
    user    
  } = useAuthStore();
  const { quickFilter = "Today", selectedTab = "New",cameFrom = '' } = route.params || {};
  const [searchTerm, setSearchTerm] = useState('');
  const { taskSearchResult, TasksList,TaskFilters ,isLoading,clearSearch} = useTaskStore();  

  const getTasks = async (search: string) => {
    try {
      const { dueFrom, dueTo, dateRange } = dateUtils.getRequiredDateRange(quickFilter||'');
      await TasksList(
        {
          userId: user?.userId,
          dueFrom: quickFilter !== 'Custom' ? dueFrom.toString() : '',
          dueTo: quickFilter !== 'Custom' ? dueTo.toString() : '',
          searchFor: search,
          sortBy: sortingOptions[0],
          filters: TaskFilters,
        },
        () => {
          console.log('✅ API call succeeded');
        },
      );
    } catch (error) {
      console.error("❌ Task API call failed:", error);
    }
  };

  // Use lodash.debounce
  const debouncedGetTasks = useCallback(
    debounce((search: string) => {
      getTasks(search);
      // clearSearch(()=>{
      //   console.log("returned....");
        
      // });
    }, 1000),
    [],
  );

  useEffect(() => {
    if (searchTerm) {
      debouncedGetTasks(searchTerm);
    }else{
      clearSearch(()=>{
        console.log("cleared successfully....");
        
      })
    }

    return () => {
      debouncedGetTasks.cancel(); // Cancel debounced function on unmount
    };
  }, [searchTerm]);

  const renderTasksList = ({ item }: { item: TaskListCardProp['task'] }) => {
    return (
      <View style={{ marginBottom: 8 }}>
        <TaskListCard
          task={item}
          onPress={() => {
            navigation.navigate('TasksDetail', { taskId: item.taskId });
          }}
        />
      </View>
    );
  };  


  const backPressHandler = () => {
    try {
      const parentNavigation = navigation.getParent();
  
      if (parentNavigation && cameFrom === 'agenda') {
        // Go directly to Home with TaskList inside (if nested)
        parentNavigation.reset({
          index: 0,
          routes: [{ name: 'Home', params: { screen: 'TaskList' } }],
        });
      } else {
        navigation.goBack();
      }
    } catch (error) {
      console.error('Navigation error:', error);
    }
  
    return true; // prevent default
  };

  return (
    <View style={[styles.container,{paddingTop:insets.top}]}>
      <SafeAreaView />
      {/* {isLoading && <Loader loading={isLoading} />} */}
      <View style={{ height: 20 }} />
      <View style={styles.rowSpaceBetweenCenter}>
        <View style={{ width: "9%", alignItems: 'flex-end' }}>
          <BackButton onPress={async() => {
          //  await clearSearch(()=>{
          //     navigation.goBack()
          //   })
          backPressHandler()
            }} />
        </View>
        <View style={{ width: '88%' }}>
          <TextField
            placeholder={'Search ID, Title'}
            value={searchTerm}
            onChangeText={setSearchTerm}
            rightIcon={Images.inputSearch}
            rightIconPress={() => {}}
          />
        </View>
      </View>
      <FlatList
        data={taskSearchResult||[]}
        // data={rawData||[]}
        renderItem={renderTasksList}
        // renderItem={renderTasksListDummy}
        keyExtractor={(item, index) => item.taskId || index.toString()}
        // keyExtractor={(item, index) => index.toString()}
        removeClippedSubviews={false} // <- Add This
      />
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

