import {
    Image,
    ImageRequireSource,
    Platform,
    StyleProp,
    StyleSheet,
    Text,
    TextInput,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import React, { useContext, useState, forwardRef, useImperativeHandle, useRef, ReactNode } from 'react';
import COLORS from '../utils/colors';
import { text } from 'stream/consumers';


interface ChipProps{
    text?:string,
    withDot?:boolean,
    dotStyles?:StyleProp<ViewStyle>,
    txtStyles?:StyleProp<TextStyle>,
    containerStyle?:StyleProp<ViewStyle>,
    dot?:boolean,
}
const Chip=({text,dotStyles,txtStyles,containerStyle,dot}:ChipProps)=>{

    return(
        <View>
            <View style={[styles.container,containerStyle]}>
                { dot &&<View style={[styles.dot,dotStyles]}/>}
                <Text style={[styles.text,txtStyles]}>{text}</Text>
            </View>
        </View>
    )
}

export default Chip;

const styles=StyleSheet.create({
    
    container:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        backgroundColor:COLORS.Red2,
        borderRadius:5,
        paddingHorizontal:7,
        paddingVertical:5,
        marginHorizontal:5
    },
    dot:{
        width:6,
        height:6,
        borderRadius:3,
        backgroundColor:COLORS.Red1,
        marginRight:5
    },
    text:{
        color:COLORS.Red1,
        fontSize:12,
        lineHeight:14,
        fontWeight:'500'
    }
})