import { View, Text,Image, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList, } from "../../navigation/navigationPropTypes";
import Images from "../../assets/images";
import COLORS from "../../utils/colors";
import { useState } from "react";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import AuthStyles from "./authStyles";
import { SimpleAlertMessagePopup } from "../../components/alertPopup";


type ResetPasswordScreenProps = NativeStackScreenProps<RootStackParamList,'ResetPassword'>;

const ResetPassword=({navigation}:ResetPasswordScreenProps)=>{    
    const [name,setName]=useState('')
    const [password,setPassword]=useState('')
    const [showPassword,setShowPassword]=useState(false)
    const [errorShown, setErrorShown] = useState(false);

    const [popupVisible,setPopupVisible]=useState(false)

    const saveNewClickHandler=()=>{
        setPopupVisible(true)
    }
    return(
        <View style={AuthStyles.container}>
        <SafeAreaView />
        <StatusBar backgroundColor={"#c3c3c3"} />        
        <Image source={Images.alSharqiLogo} width={250} height={120} style={{alignSelf: "center",height:120,width:230,marginVertical:20}} resizeMode="contain"/>                
        <Text style={AuthStyles.title}>Reset password</Text>        
        <Text style={[AuthStyles.subTtile,{marginBottom:errorShown?30:60}]}>Reset your password here</Text>        
       
        <TextField
            placeholder="Enter OTP sent to your email"
            title="OTP"
            rowContainerStyle={AuthStyles.inputStyles}
            value={name}
            onChangeText={setName}
        />
        
        <View style={{height:40}}/>
        <TextField
            placeholder="Enter your password"
            title="New Password*"
            rowContainerStyle={AuthStyles.inputStyles}
            rightIcon={showPassword ? Images.EyeSlash:Images.EyeSlash}
            rightIconPress={() => setShowPassword(!showPassword)}
            secureTextEntry={showPassword ? false : true}
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={saveNewClickHandler}
        />        
        <View style={{height:40}}/>
        <TextField
            placeholder="Enter your password"
            title="Re-enter new password*"
            rowContainerStyle={AuthStyles.inputStyles}
            rightIcon={showPassword ? Images.EyeSlash:Images.EyeSlash}
            rightIconPress={() => setShowPassword(!showPassword)}
            secureTextEntry={showPassword ? false : true}
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={saveNewClickHandler}
        />        
        
        <View style={{height:50}}/>
        
        <Button title="Save new password" btnStyle={{}} onPress={saveNewClickHandler}            
            textStyle={AuthStyles.btnTxtStyle} />  
             <SimpleAlertMessagePopup
                            modalVisible={popupVisible}
                            handleClose={() => {                                
                                setPopupVisible(false)
                            }}                            
                            outlinedRedButton
                            btnText="Login account"
                            AppModalTitle="Successfully!"
                            AppModalDescriptionComponent={() => (
                                <View style={{ paddingHorizontal: 20 }}>
                                    <Text style={{ color:COLORS.Gray2,fontSize:14,textAlign: 'center' }}>
                                    Your password has been successfully reset
                                    </Text>
                                </View>
                            )}
                        />      
    </View>
    )
}

export default ResetPassword;