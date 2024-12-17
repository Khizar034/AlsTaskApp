import { View, Text,Image, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList, } from "../../navigation/navigationPropTypes";
import Images from "../../assets/images";
import COLORS from "../../utils/colors";
import { useState } from "react";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import AuthStyles from "./authStyles";
import { LogoutPopup, SimpleAlertMessagePopup } from "../../components/alertPopup";



type ForgotPasswordScreenProps = NativeStackScreenProps<RootStackParamList,'ForgotPassword'>;

const ForgotPassword=({navigation}:ForgotPasswordScreenProps)=>{
    const [name,setName]=useState('')
    const [popupVisible,setPopupVisible]=useState(false)
    const [messagePopupVisible, setMessagePopupVisible] = useState('')
   
    const sbmitClickHandler=()=>{
        // setPopupVisible(true)
        navigation.navigate("ResetPassword",{someThingIfBackLink:""})
    }
    return(
        <View style={AuthStyles.container}>
        <SafeAreaView />
        <StatusBar backgroundColor={"#c3c3c3"} />        
        <Image source={Images.alSharqiLogo} width={250} height={120} style={{alignSelf: "center",height:120,width:230,marginVertical:20}} resizeMode="contain"/>                
        <Text style={AuthStyles.title}>Forget password</Text>        
        <Text style={[AuthStyles.subTtile,{textAlign:'center',width:'90%',marginVertical:5}]}>Reset your account password using your
        registered email or user name</Text>        
        <View style={{marginTop:40}}>
        <TextField
            placeholder="Enter your email address here"
            title="Email*"
            rowContainerStyle={AuthStyles.inputStyles}
            value={name}
            onChangeText={setName}
        />
        </View>
        <View style={{height:50}}/>
            
        <Button title="Submit" btnStyle={{}} onPress={sbmitClickHandler}            
            textStyle={AuthStyles.btnTxtStyle} /> 

            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                    <TouchableOpacity
                        style={AuthStyles.fpHavePasswordContainer}
                        onPress={() => navigation.navigate("Login")}>
                        <Text
                            style={AuthStyles.fpHavePassword}>
                            Have a password?{' '}
                            <Text
                                style={[AuthStyles.fpHavePassword,{color:COLORS.Black,fontWeight:'600'}]}>
                                Login
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </View>                 
                        <SimpleAlertMessagePopup
                            modalVisible={popupVisible}
                            handleClose={() => {
                                setMessagePopupVisible('');
                                setPopupVisible(false)
                            }}                            
                            // outlinedRedButton
                            AppModalTitle="Thank you!"
                            AppModalDescriptionComponent={() => (
                                <View style={{ paddingHorizontal: 20 }}>
                                    <Text style={{ color:COLORS.Gray2,fontSize:14,textAlign: 'center' }}>
                                    Thanks! We've sent password reset instructions to your email {``}
                                        <Text style={{fontWeight:'bold'}}>{"abbas.ali5788@gmail.com"}</Text>{` `}                                        
                                        Please check your inbox, and if needed, your spam folder
                                    </Text>
                                </View>
                            )}
                        />                         

                        {/* <LogoutPopup
                             modalVisible={popupVisible}
                             handleLogout={()=>{}}
                             handleClose={() => {
                                 setMessagePopupVisible('');
                                 setPopupVisible(false)
                             }}                            
                             // outlinedRedButton
                             btnText="Logout"
                             AppModalTitle="Logout of John Doe?"
                             
                        /> */}
    </View>
    )
}

export default ForgotPassword;