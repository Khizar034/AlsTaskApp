// import { View, Text} from "react-native";
// import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
// import { RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";


// type TasksScreenProps = NativeStackScreenProps<TabParamList,'Tasks'>;

// const Tasks=({navigation}:TasksScreenProps)=>{

//     return(
//         <View>
//             <Text>Tasks</Text>
//         </View>
//     )
// }

// export default Tasks;


import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Modal,
    Alert,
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
  type TasksScreenProps = NativeStackScreenProps<TabParamList,'Tasks'>;

  const quickFilters = [
    'Today',
    'This Week',
    'Next Week',
    'This Month',
    'Custom',
  ];
  interface Item {
    id: string;
    title: string;
    normalImg: any;    
  }
  const Tabs: string[] = ['New','In Progress','Completed','Canceled'];
  const Tasks=({navigation}:TasksScreenProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [quickFilter, setQuickFilter] = useState('Today');
    const [sortPopupVisible, setSortPopupVisible] = useState(false);
    const [filterPopupVisible, setFilterPopupVisible] = useState(false);
    const [sortBy, setSortBy] = useState('Assigned (Newest first)');
    const {user, LogoutUser} = useAuthStore();
    const {isLoading, error, logiTasks, AgendaFilters, tasks} = useTaskStore();
    const [filters, setFilters] = useState(AgendaFilters);
    const [isInputFocused, setInputFocused] = useState(false);
    const [selectedTab, setSelectedTab] = useState("New");
  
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
            searchFor: '',
            sortBy: sortBy,
            filters: filters,
          },
          () => {
            console.log('api call succeeded');
          },
        );
      };
      getTasks();
    }, [sortBy, filters, quickFilter]);
    const sortClickHandler = () => {
      setSortPopupVisible(true);
    };

    const getRequiredImage=(item:string,isSelected:boolean)=>{
        switch(item){
            case "New":
                return isSelected?Images.NewSelected:Images.New;
            case "In Progress":
                return isSelected?Images.InprogressSelected:Images.Inprogress;
            case "Completed":
                return isSelected?Images.CompletedSelected:Images.Completed;
            case "Canceled":
                return isSelected?Images.InprogressSelected:Images.Inprogress;
            default:
                return ""
        }
    }
    const renderTabItem=({item, index}: {item: string; index: number}) => {
        return (
          <TouchableOpacity 
          style={styles.tab}
          onPress={() => setSelectedTab(item)}>
            <Image source={getRequiredImage(item,selectedTab==item)}
                    style={styles.tabImage}
                   resizeMode='contain'
                   />
           <Text>{item}</Text>
          </TouchableOpacity>
        );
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
        <View style={styles.rowSpaceBetweenCenter}>
            <Text style={styles.title}>Tasks</Text>
            
          {/* <View style={{width: !isInputFocused?'85%':'100%'}}>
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
          </View> */}
          <View style={styles.rowEndCenter}>
          <TouchableOpacity onPress={filterClickHandler}>
            <Image source={Images.Search} style={[styles.filterImage,{height:30,width:30}]} resizeMode='contain'/>
          </TouchableOpacity>
          <TouchableOpacity onPress={filterClickHandler}>
            <Image source={Images.Filter} style={styles.filterImage}  resizeMode='contain'/>
          </TouchableOpacity>
          </View>
        </View>
        
        <FlatList 
        data={Tabs}
        renderItem={renderTabItem}
        keyExtractor={(item)=>item}
        horizontal
        showsHorizontalScrollIndicator={false}
        />
        
        {
          !isInputFocused &&(
            <>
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
      paddingLeft: 10,
    },
    tab:{
        backgroundColor: COLORS.White,
        borderRadius: 10,
        padding: 5,
        justifyContent:'center',
        alignItems:'center',
        flex:1,
        width:75,
        height:80,
        marginLeft:7
      },
      tabImage:{height:30,width:30,},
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
    filterImage: {height: 45, width: 45, marginRight: 10},
    quickFiltersContainer: {paddingLeft: 6, marginVertical: 10},
    chevronImg: {height: 10, width: 10},
    filterChip: {
      backgroundColor: COLORS.Gray3,
      marginRight: 7,
      paddingVertical: 7,
      paddingHorizontal: 10,
      borderRadius: 10,
    },
    row:{
        flexDirection:'row'
    }
    // chipContainer:(quickFilter:string,item:string)=>({ backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3, marginLeft: 1, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 })
  });
  