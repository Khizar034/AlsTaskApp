import { View, Text,Image, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity} from "react-native";
import { NativeStackNavigationProp,NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";
import Images from "../../assets/images";
import COLORS from "../../utils/colors";
import { useState } from "react";
import TextField from "../../components/TextField";
import Button from "../../components/Button";
import AuthStyles from "./authStyles";
import useAuthStore from "../../zustand/stores/authStore";
import Loader from "../../components/loader";


export type LoginScreenProps = NativeStackScreenProps<RootStackParamList,'Login'>;

const Login=({navigation}:LoginScreenProps)=>{    
    
    const { isLoading, error,LoginUser  } =useAuthStore()
    const [name,setName]=useState('')
    const [password,setPassword]=useState('')
    const [showPassword,setShowPassword]=useState(false)
    const [errorShown, setErrorShown] = useState(false);

    const checkValidity = () => {
        if (!name || !password) {
            // setError('Invalid user name or password')
            return false
        }
        else return true
    }
    
    const signInClickHandler=async()=>{
        if(checkValidity()){            
          const result=await  LoginUser(name,password,() => {                        
            navigation.replace('Main'); 
          })
        }
    }
    
    return(
        <View style={AuthStyles.container}>
        <SafeAreaView />
      {isLoading && <Loader loading={isLoading} />}
        <StatusBar backgroundColor={"#c3c3c3"} />        
        <Image source={Images.alSharqiLogo} width={250} height={120} style={{alignSelf: "center",height:120,width:230,marginVertical:20}} resizeMode="contain"/>                
        <Text style={AuthStyles.title}>Welcome back!</Text>        
        <Text style={[AuthStyles.subTtile,{marginBottom:error?30:60}]}>Sign in to get started</Text>        
        {
           error &&  <Text style={[AuthStyles.subTtile,{color:COLORS.Red,marginBottom:error?30:0}]}>Invalid user name or password</Text>
        }
        <TextField
            placeholder="Enter user name"
            title="User name*"
            rowContainerStyle={AuthStyles.inputStyles}
            value={name}
            onChangeText={setName}
        />
        
        <View style={{height:40}}/>
        <TextField
            placeholder="Enter your password min 6 characters"
            title="Password*"
            rowContainerStyle={AuthStyles.inputStyles}
            rightIcon={showPassword ? Images.EyeSlash:Images.EyeSlash}
            rightIconPress={() => setShowPassword(!showPassword)}
            secureTextEntry={showPassword ? false : true}
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={signInClickHandler}
        /> 
        <View style={{alignSelf:'flex-end',marginTop:20,marginBottom:50}}>
        <TouchableOpacity  onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={AuthStyles.forgotTxt}>Forget password</Text>
        </TouchableOpacity>
        </View>
        
        <Button title="Sign in" btnStyle={{}} onPress={signInClickHandler}
            disabled={!checkValidity()}
            textStyle={AuthStyles.btnTxtStyle} />        
    </View>
    )
}

export default Login;

