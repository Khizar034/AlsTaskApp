import { View, Text} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";


type TasksScreenProps = NativeStackScreenProps<TabParamList,'Tasks'>;

const Tasks=({navigation}:TasksScreenProps)=>{
    
    return(
        <View>
            <Text>Tasks</Text>
        </View>
    )
}

export default Tasks;