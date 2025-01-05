import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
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
import TaskListCard, { TaskListCardProp } from '../../components/tasks/TaskListCard';
import COLORS from '../../utils/colors';
import TextField from '../../components/TextField';
import {useState, useEffect, useMemo} from 'react';
import Chip from '../../components/chip';
import dateUtils from '../../utils/dateUtils';
import {TaskFilterPopup} from '../../components/tasks/TaskFilterPopup';
import useAuthStore from '../../zustand/stores/authStore';
import {TaskSortPopup} from '../../components/tasks/TaskSortPopup';
import useTaskStore, {AgendaFilterTypes} from '../../zustand/stores/tasksStore';
import Loader from '../../components/loader';
type HomeScreenProps = NativeStackScreenProps<TabParamList, 'Home'>;
const quickFilters = [
  'Today',
  'This Week',
  'Next Week',
  'This Month',
  'Custom',
];
// const rawData = [
//   {
//     type: 'simple',
//     Title: 'Test Name ABC',
//     Priority: 'Critical',
//     Status: 'In Progress',
//     Task_Id: '8547',
//     DueDate: '12 Apr, 2024',
//     RecordNo: '1120242',
//     RecordType: 'Transport',
//   },
//   {
//     type: 'Appointment',
//     Title: 'Test Name XYZ',
//     Priority: 'High',
//     Status: 'Cancelled',
//     Task_Id: '1542',
//     DueDate: '12 Apr, 2024',
//     RecordNo: '1120242',
//     RecordType: 'Load',
//     ApptDate: '12 Apr, 2024',
//     ApptStatus: 'New',
//     ApptId: '',
//   },
//   {
//     type: 'Move',
//     Title: 'Test Name DEF',
//     Priority: 'High',
//     Status: 'Cancelled',
//     Task_Id: '1534',
//     DueDate: '12 Apr, 2024',
//     RecordNo: '1120242',
//     RecordType: 'Load',
//     ChasisNo: '685476',
//     Location: 'Lahore PAK',
//     tripType: 'Pull Container',
//   },
// ];

const Home = ({navigation}: HomeScreenProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [quickFilter, setQuickFilter] = useState('Today');
  const [sortPopupVisible, setSortPopupVisible] = useState(false);
  const [filterPopupVisible, setFilterPopupVisible] = useState(false);
  const [sortBy, setSortBy] = useState('Assigned (Newest first)');
  const {user, LogoutUser} = useAuthStore();
  const {isLoading, error, logiTasks, AgendaFilters, tasks} = useTaskStore();
  const [filters, setFilters] = useState(AgendaFilters);
  const [isInputFocused, setInputFocused] = useState(false);
  // const [text, setText] = useState(false);

  useEffect(() => {
    // console.log("getTasks Payload is ",{
    //     userId:user?.userId,
    //     dueFrom:quickFilter !== "Custom" && dateUtils.getRequiredDateRange(quickFilter).dueFrom,
    //     dueTo:quickFilter !== "Custom" && dateUtils.getRequiredDateRange(quickFilter).dueTo,
    //     searchFor:'',
    //     sortBy:sortBy,
    //     filters:filters,
    // });
    // console.log("user is ",user);

    const getTasks = async () => {
      // userId:user?.userId,
      await logiTasks(
        {
          userId: '4846669130204072129',
          dueFrom:
            quickFilter !== 'Custom'
              ? dateUtils.getRequiredDateRange(quickFilter).dueFrom.toString()
              : '',
          dueTo:
            quickFilter !== 'Custom'
              ? dateUtils.getRequiredDateRange(quickFilter).dueTo.toString()
              : '',
          searchFor: searchTerm,
          sortBy: sortBy,
          filters: filters,
        },
        () => {
          console.log('api call succeeded');
        },
      );
    };
    getTasks();
  }, [sortBy, filters, quickFilter,searchTerm]);
  const sortClickHandler = () => {
    setSortPopupVisible(true);
  };

  const appliedFilterKeys = useMemo(() => {
    return Object.keys(filters).filter(key => filters[key] !== '');
  }, [filters]);

  const filterClickHandler = () => {
    setFilterPopupVisible(true);
  };

  const renderQuikcFilters = ({item, index}: {item: string; index: number}) => {
    return (
      <TouchableOpacity onPress={() => setQuickFilter(item)}>
        <Chip
          text={item}
          containerStyle={{
            backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3,
            marginLeft: 1,
            paddingVertical: 10,
            paddingHorizontal: 15,
            borderRadius: 10,
          }}
          txtStyles={{color: COLORS.Black, fontWeight: '500', fontSize: 14}}
        />
      </TouchableOpacity>
    );
  };

  const renderAgendaList = ({item, index}: {item:TaskListCardProp,index:number}) => {
    return (
      <View style={{marginBottom: 10}}>
        <TaskListCard 
          name={item.name} 
          onPress={() => {}}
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
      {isLoading && <Loader loading={isLoading} />}
      <View style={{height: 20}} />
      <View style={styles.rowStart}>
        <View style={{width: !isInputFocused?'85%':'100%'}}>
          <TextField
            placeholder={'Search ID, Title'}
            value={searchTerm}
            onChangeText={text => setSearchTerm(text)}
            rightIcon={Images.Search}
            rightIconPress={() => {}}
            rowContainerStyle={{backgroundColor: 'transparent'}}
            mainContainer={{paddingHorizontal: 10}}
            onFocus={() => setInputFocused(true)}
            onBlur={() => setInputFocused(false)}

          />
        </View>
        {
          !isInputFocused &&(
        <TouchableOpacity onPress={filterClickHandler}>
          <Image source={Images.Filter} style={styles.filterImage} />
        </TouchableOpacity>
          )
        }
      </View>
      {
        !isInputFocused &&(
          <>
<Text style={styles.title}>Agenda</Text>
      <View style={styles.quickFiltersContainer}>
        <FlatList
          data={quickFilters}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={renderQuikcFilters}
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
          {tasks?.length} results found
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
            data={appliedFilterKeys}
            keyExtractor={(item, index) => item}
            renderItem={renderAppliedFilter}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
          <TouchableOpacity onPress={clearAllFilters}>
            <Text style={{color: COLORS.Black3, fontWeight: 500}}>
              Clear All
            </Text>
          </TouchableOpacity>
        </View>
      )}
          </>
        )
      }
      
      <FlatList
        data={tasks ? tasks : []}
        renderItem={renderAgendaList}
        keyExtractor={(item, index) => item.taskId?item.taskId:index.toString()}
      />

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
        modalType="bottomSheet"
        // selectedSorting={sortBy}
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
