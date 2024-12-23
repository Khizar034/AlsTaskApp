import { View, Text, TouchableOpacity, StyleSheet, Platform, ViewStyle, TextStyle, StyleProp, DimensionValue, Image, Modal } from 'react-native';
import React, { useEffect } from 'react';
import Images from '../../assets/images';
import COLORS from '../../utils/colors';
import { title } from 'process';
import Divider from '../divider';
import useAuthStore from '../../zustand/stores/authStore';
import { useNavigation } from '@react-navigation/native';
import storageService from '../../utils/storageUtils';


interface ProfilePopupProps {
    modalVisible: boolean;
    backPress: () => void;
    // logoutClickHandler: () => void;

}

export const ProfilePopup: React.FC<ProfilePopupProps> = ({
    modalVisible,
    backPress,
    // logoutClickHandler
}) => {
    const { isLoading, error, user, LogoutUser } = useAuthStore();
    const navigation=useNavigation()

    useEffect(() => {
        console.log("user", user);

    }, [])
    
    const logoutClickHandler=()=>{
        console.log("logout clicked");
        LogoutUser({},()=>{
            navigation.replace('Splash')
            storageService.removeItem("userToken")
        })
    }
    return (
        <Modal visible={modalVisible} transparent={true} statusBarTranslucent={false} animationType="fade">
            <View style={styles.centeredView}>
                <View style={[styles.modalView]}>
                    <View style={styles.contentContainer}>
                        <TouchableOpacity style={styles.rowStartCenter} onPress={backPress}>
                            <Image source={Images.BackButton} style={styles.backImg} />
                            <Text style={styles.title}>Profile</Text>
                        </TouchableOpacity>
                        {/* profile photo */}
                        <View style={styles.circle}>
                            {/* <Image /> */}
                        </View>
                        {/* USER NAME */}
                        <Text style={styles.title}>{user?.name}</Text>
                        <Text style={styles.userRole}>{user?.type}</Text>
                        <Text style={[styles.userRole, { color: COLORS.Gray2 }]}>{user?.email}</Text>
                        <Text style={[styles.userRole, { color: COLORS.Gray2 }]}>{user?.contact}</Text>
                        <View style={styles.sapce} />
                        <Divider color={COLORS.Gray3} />
                        <View style={styles.sapce} />
                        <View style={styles.rowStartCenter}>
                            <TouchableOpacity style={styles.optionContainer}>
                                <Image source={Images.TermsAndCondition} style={styles.optionImg} resizeMode='contain' />
                            </TouchableOpacity>
                            <Text style={styles.optionTxt}>Terms & Conditions</Text>
                        </View>
                        <View style={styles.sapce} />
                        {/* privacy policy */}
                        <View style={styles.rowStartCenter}>
                            <TouchableOpacity style={styles.optionContainer}>
                                <Image source={Images.PrivacyPolicy} style={styles.optionImg} resizeMode='contain' />
                            </TouchableOpacity>
                            <Text style={styles.optionTxt}>Privacy Policy</Text>
                        </View>
                        <View style={styles.sapce} />
                        {/* Logout */}
                        <TouchableOpacity style={styles.rowStartCenter} onPress={logoutClickHandler}>
                            <View style={styles.optionContainer}>
                                <Image source={Images.Logout} style={styles.optionImg} resizeMode='contain' />
                            </View>
                            <Text style={styles.optionTxt}>Logout</Text>
                        </TouchableOpacity>
                        {/* alsharqi logo */}
                        <View style={[styles.rowSpaceBetweenCenter, styles.logoContainer]}>
                            <Image source={Images.alSharqiLogo} style={styles.logo} resizeMode='contain' />
                            <Text style={styles.appVersion}>App Version:1.0.0 (2023-05-16)</Text>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};


const styles = StyleSheet.create({
    centeredView: { flex: 1, justifyContent: 'flex-start', alignItems: 'flex-start', backgroundColor: 'rgba(0, 0, 0, 0.5)', },
    modalView: {
        flex: 1,
        backgroundColor: COLORS.White,
        borderRadius: 20,
        padding: 5,
        width: '70%',
        height: '100%',
        paddingTop: 15,
    },
    backImg: { width: 20, height: 20, marginHorizontal: 10 },
    userRole: { fontSize: 14, color: COLORS.Gray0, },
    title: { fontSize: 20, color: COLORS.Black },
    circle: { marginVertical: 5, marginTop: 25, width: 60, height: 60, borderRadius: 60, backgroundColor: COLORS.Gray, },
    rowSpaceBetweenCenter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    rowStartCenter: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' },
    rowStart: { flexDirection: 'row', justifyContent: 'flex-start', },
    contentContainer: { alignItems: 'flex-start', position: 'relative', paddingHorizontal: 10, flex: 1 },
    sapce: { height: 20 },
    optionContainer: { height: 35, width: 35, padding: 5, borderRadius: 7, backgroundColor: COLORS.Red4, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    optionImg: { width: 25, height: 25 },
    optionTxt: { fontSize: 16, color: COLORS.Black, fontWeight: '500' },
    logoContainer: { position: 'absolute', bottom: -20, left: 0 },
    logo: { width: 90, height: 90, marginHorizontal: 8 },
    appVersion: { fontSize: 10, color: COLORS.Gray2 }
});
