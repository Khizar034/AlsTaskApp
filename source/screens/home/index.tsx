import { View, Text,Image} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";
import Images from "../../assets/images";


type HomeScreenProps = NativeStackScreenProps<TabParamList,'Home'>;

const Home=({navigation}:HomeScreenProps)=>{
    
// console.log("Calendar path:", require('../../assets/images/calendar.png'));

    // const btnPress=()=>{navigation.navigate("Tasks",navigation.navigate(""))}
    return(
        <View>
            <Text>Home Screen</Text>
            <Image source={Images.Calendar} style={{height:10,width:10}}/>
        </View>
    )
}

export default Home;