import { View, Text} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileDrawerParamList, RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";
import { DrawerScreenProps } from "@react-navigation/drawer";

// type ProfileScreenProps = DrawerScreenProps<ProfileDrawerParamList, 'Profile'>;
type ProfileScreenProps = DrawerScreenProps<ProfileDrawerParamList,'Profile'>;

const Profile=({navigation}:ProfileScreenProps)=>{
    
    return(
        <View>
            <Text>Profile</Text>
        </View>
    )
}

export default Profile;