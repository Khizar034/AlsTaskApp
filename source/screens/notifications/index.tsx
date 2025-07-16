import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useEffect, useState,useMemo,useCallback} from 'react';
import {
  
  SectionList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions
} from 'react-native';
import Images from '../../assets/images';
import {TabParamList} from '../../navigation/navigationPropTypes';
import COLORS from '../../utils/colors';
import useAuthStore from '../../zustand/stores/authStore';
import ListEmptyMessage from '../../components/ListEmptyMessage';
import Loader from '../../components/loader';
import { useIsFocused } from '@react-navigation/native';
import useTaskStore from '../../zustand/stores/tasksStore';
import moment from 'moment';
import {useTabLoading } from '../../navigation/tabs/TabLoadingContext';



const {width,height}=Dimensions.get('window');
type NotificationScreenProps = NativeStackScreenProps<
  TabParamList,
  'Notifications'
>;

const Notifications = ({navigation}: NotificationScreenProps) => {
  const { setTabLoading } = useTabLoading();
  // const [loading, setLoading] = useState(true);

  const {isLoading, error, getNotifications,notifications,markNotificationAsRead} = useTaskStore();
  const [selectedTab, setSelectedTab] = useState('All');
  const isFocused = useIsFocused();


  // useEffect(() => {
  //   setTabLoading('Notifications', true);
  //   // Simulate async fetch
  //   setTimeout(() => {
  //     setTabLoading('Notifications', false);
  //     setLoading(false);
  //   }, 2000);
  //   // Optionally clean up
  //   return () => setTabLoading('Notifications', false);
  // }, []);

useEffect(()=>{
  const notificationCall=async()=>{
    await getNotifications()
  }
  if(isFocused){
    notificationCall();
  }
},[isFocused])

// Types
type NotificationItem = {
  notificationId: string;
  taskName: string;
  message: string;
  date: string; // ISO string
};

type NotificationGroup = {
  notificationDate: string; // e.g. "24 Feb,2025"
  notificationData: NotificationItem[];
};

const getRequiredArray = (): NotificationGroup[] =>
  selectedTab === "Unread"
    ? notifications?.unread ?? []
    : notifications?.all ?? [];

// Sort groups by date descending using moment
const sortedGroups: NotificationGroup[] = getRequiredArray()
  .slice()
  .sort((a, b) =>
    moment(b.notificationDate, 'DD MMM,YYYY').valueOf() -
    moment(a.notificationDate, 'DD MMM,YYYY').valueOf()
  );

// Sort notifications within each group (latest first)
const sections = useMemo(() => {
  return sortedGroups.map(group => ({
    title: group.notificationDate,
    key: group.notificationDate,
    data: group.notificationData
      .slice()
      .sort((a, b) =>
        moment(b.date).valueOf() - moment(a.date).valueOf()
      )
  }));
}, [sortedGroups]);


// const getRequiredArray=()=>selectedTab=="Unread"?notifications?.unread:notifications?.all;

// const sections = (getRequiredArray() || []).map(group => ({
//   title: group.notificationDate,
//   data: group.notificationData
// }));


const handleNotificationPress = async (id: string) => {
  await markNotificationAsRead(id);
  // Optionally show a toast or reload notifications
};

const renderNotificationItem = ({ item, index }: { item: NotificationItem; index: number })=>(
<>
              {/* second card */}
              <TouchableOpacity style={styles.notificationContainer} 
              onPress={() => handleNotificationPress(item.notificationId)}>                
                  <Image
                    source={
                      index == 1 ? Images.ProfileImage1 : Images.ProfileImage2
                    }
                    style={styles.img}
                    resizeMode="cover"
                  />                
                <View style={{flex:4}}>
                  {/* text with black5, bold with black 2 */}
                  <Text style={styles.txt}>
                   {` `}{item?.message}{` `}
                    {/* Jay Hunt assigned you a task of{' '} */}
                    <Text style={styles.txtBold}>{item?.taskName}</Text>{' '}
                    against{' '}
                    {/* <Text style={styles.txtBold}> Transport - {item?.transportName}</Text> */}
                  </Text>
                  <View style={{flexDirection: 'row', marginTop: 5}}>
                    {/* calendar icon */}
                    <Image
                      source={index == 1 ? Images.ClockOrange : Images.Calendar}
                      style={styles.icon}
                      resizeMode="contain"
                    />
                    <Text
                      style={[
                        styles.date,
                        index == 1 && {color: COLORS.Orange},
                      ]}>
                      {' '}
                      {index == 1
                        ? 'Remaining Time: -- left'
                        : '---'}
                    </Text>
                  </View>
                </View>
                <View style={styles.item}>
                  {/* time */}
                  <Text style={styles.time}>{moment(item.date).local().format('hh:mm A')}</Text>
                </View>
              </TouchableOpacity>
            </>
)

return(
  <View>
    <Text>Notifications</Text>
  </View>
)

//   return (
//     <View style={{flex:1}}>
//       <SafeAreaView />      
//       {isLoading  && <Loader loading={isLoading} />}

//       <View style={styles.notificationHeader}>
//         <Text style={styles.title}>Notifications</Text>
//         <View
//           style={{
//             position: 'absolute',
//             bottom: 0,
//             flexDirection: 'row',
//             justifyContent: 'flex-start',
//             marginLeft: 15,
//           }}>
//           <TouchableOpacity onPress={() => setSelectedTab('All')}>
//             <Text
//               style={[styles.tab, 'All' == selectedTab && styles.SelectedTab]}>
//               All ({notifications?.allCount ?? 0})
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => setSelectedTab('Unread')}>
//             <Text
//               style={[
//                 styles.tab,
//                 'Unread' == selectedTab && styles.SelectedTab,
//               ]}>
//               Unread ({notifications?.unreadCount ?? 0})
//             </Text>
//           </TouchableOpacity>
//         </View>
//       </View>
// {
//   notifications ?(
//       <SectionList
//       sections={sections}
//       keyExtractor={(item,index) => item?.notificationId||index.toString()}
//       renderSectionHeader={({ section: { title } }) => (
//         <View style={styles.sectionHeader}>
//           <Text style={styles.sectionHeaderText}>{title}</Text>
//         </View>
//       )}
//       renderItem={renderNotificationItem}
//         // renderItem={({item, index}:{item:NotificationItem,index:number}) => {          
          
//         //   return (
//         //     <>
//         //       {/* second card */}
//         //       <TouchableOpacity style={styles.notificationContainer} 
//         //       onPress={() => handleNotificationPress(item.notificationId)}>                
//         //           <Image
//         //             source={
//         //               index == 1 ? Images.ProfileImage1 : Images.ProfileImage2
//         //             }
//         //             style={styles.img}
//         //             resizeMode="cover"
//         //           />                
//         //         <View style={{flex:4}}>
//         //           {/* text with black5, bold with black 2 */}
//         //           <Text style={styles.txt}>
//         //            {` `}{item?.message}{` `}
//         //             {/* Jay Hunt assigned you a task of{' '} */}
//         //             <Text style={styles.txtBold}>{item?.taskName}</Text>{' '}
//         //             against{' '}
//         //             <Text style={styles.txtBold}> Transport - {item?.transportName}</Text>
//         //           </Text>
//         //           <View style={{flexDirection: 'row', marginTop: 5}}>
//         //             {/* calendar icon */}
//         //             <Image
//         //               source={index == 1 ? Images.ClockOrange : Images.Calendar}
//         //               style={styles.icon}
//         //               resizeMode="contain"
//         //             />
//         //             <Text
//         //               style={[
//         //                 styles.date,
//         //                 index == 1 && {color: COLORS.Orange},
//         //               ]}>
//         //               {' '}
//         //               {index == 1
//         //                 ? 'Remaining Time: -- left'
//         //                 : '---'}
//         //             </Text>
//         //           </View>
//         //         </View>
//         //         <View style={styles.item}>
//         //           {/* time */}
//         //           <Text style={styles.time}>{moment(item.date).local().format('hh:mm A')}</Text>
//         //         </View>
//         //       </TouchableOpacity>
//         //     </>
//         //   );
//         // }}
//       />
//       ):(        
// <ListEmptyMessage
//           imageSource={Images.Empty}
//           message="No record found!"
//         />    
//       )}
//     </View>
//   );
};

export default Notifications;

const styles = StyleSheet.create({
  notificationHeader: {
    marginVertical: 50,
    paddingHorizontal: 15,
    height: 100,
    width: '100%',
    backgroundColor: COLORS.White,
    borderWidth: 1,
    borderColor: COLORS.NotificationBorder,
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    position: 'relative',
  },
  title: {
    fontSize: width>600?24:18,
    lineHeight: 28,
    fontWeight: '400',
    color: COLORS.Black,
    marginTop: 10,
  },
  tab: {
    fontSize: width>600?18:14,
    lineHeight: 20,
    fontWeight: '400',
    marginRight: 15,
    paddingBottom: 10,
    color: COLORS.Gray2,
  },
  SelectedTab: {color: COLORS.Black, borderBottomWidth: 2, fontWeight: '500'},
  notificationContainer: {
    // marginTop:50,
    // height:150,
    paddingVertical: width>600?20:15,
    width: '100%',
    paddingHorizontal: 15,
    backgroundColor: COLORS.White,
    borderWidth: 1,
    borderColor: COLORS.NotificationBorder,
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems:'center'
  },
  item: {
    flex: 1,
    // alignSelf:'flex-end'
    // width:54
  },
  img: {
    width: 40,
    height: 40,
    borderRadius: 40 / 2,
    // marginRight:10,
    alignSelf: 'flex-start',
  },
  txt: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '400',
    color: COLORS.Black5,
    alignSelf: 'center',
  },
  txtBold: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '500',
    color: COLORS.Black2,
  },
  time: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.Gray2,
    alignSelf: 'flex-end',
    marginTop: -7,
  },
  icon: {
    width: 20,
    height: 20,
    marginLeft: 5,
  },
  date: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.Gray2,
  },
  sectionHeader: {
    backgroundColor: COLORS.Gray4,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  sectionHeaderText: {
    fontWeight: '700',
    color: COLORS.Black2,
    fontSize: 16,
  },
});
