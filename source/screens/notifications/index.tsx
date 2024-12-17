import { View, Text} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";


type NotificationScreenProps = NativeStackScreenProps<TabParamList,'Notifications'>;

const Notifications=({navigation}:NotificationScreenProps)=>{
    
    return(
        <View>
            <Text>Notifications</Text>
        </View>
    )
}

export default Notifications;