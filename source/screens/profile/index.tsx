import { View } from "react-native";
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileDrawerParamList } from "../../navigation/navigationPropTypes";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { ProfilePopup } from "../../components/profile/profileSidePopup";
import { useEffect, useState } from "react";

// type ProfileScreenProps = DrawerScreenProps<ProfileDrawerParamList, 'Profile'>;
type ProfileScreenProps = DrawerScreenProps<ProfileDrawerParamList, 'Profile'>;

const Profile = ({ navigation }: ProfileScreenProps) => {
    const [isModalVisible, setModalVisible] = useState(true); // Default to true to show the modal

    useEffect(() => {
        setModalVisible(true)
        // Set modal visibility when navigating to this screen
        const unsubscribe = navigation.addListener('focus', () => {
            setModalVisible(true); // Show the modal when screen is focused
        });

        return unsubscribe; // Cleanup subscription on unmount
    }, [navigation]);

    return (
        <View style={{ flex: 1 }}>
            <ProfilePopup
                backPress={() => {
                    setModalVisible(false); // Hide modal on back press
                    navigation.goBack();
                }}
                modalVisible={isModalVisible} // Pass the modal visibility state if you want to use it
                // logoutClickHandler={()}
            />
        </View>
    );
}

export default Profile;
