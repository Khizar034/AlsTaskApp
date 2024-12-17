import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, Image } from 'react-native';
import React from 'react';
import COLORS from '../utils/colors';
import Images from '../assets/images';

interface OutLinedButtonProps {
    style?: ViewStyle;
    label: string;
    onPress: () => void;
    labelStyle?: TextStyle;
    disabled?: boolean;
}

export const OutLinedButton: React.FC<OutLinedButtonProps> = ({ 
    style, 
    label, 
    onPress, 
    labelStyle, 
    disabled 
}) => {
    return (
        <TouchableOpacity 
            onPress={onPress}
            disabled={disabled}
            style={[
                styles.outlinedBtnContainer, 
                { ...style }
            ]}>
            <Text style={[styles.outLinedBtnlabelStyle, { ...labelStyle }]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
};

interface ButtonProps {
    onPress: () => void;
    title?: string;
    btnStyle?: ViewStyle;
    textStyle?: TextStyle;
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
    onPress, 
    title, 
    btnStyle, 
    textStyle, 
    disabled 
}) => {
    return (
        <TouchableOpacity 
            disabled={disabled} 
            style={[styles.container, btnStyle, { opacity: disabled ? 0.5 : 1, zIndex: -500 }]} 
            onPress={onPress}
        >
            <Text style={[{ color: COLORS.White }, textStyle]}>
                {title || 'Button'}
            </Text>
        </TouchableOpacity>
    );
};

interface BackButtonProps {
    onPress: () => void;
}

export const BackButton: React.FC<BackButtonProps> = ({ onPress }) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={styles.backBtnContainer}>
                <Image source={Images.BackButton} style={{width:50,height:50}} resizeMode='contain' />
            </View>
        </TouchableOpacity>
    );
};

export default Button;

const styles = StyleSheet.create({
    outlinedBtnContainer:{
 justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal:20,
        paddingVertical:6,
        borderColor:COLORS.Red,
        borderWidth:1.5,
        borderRadius:12
    },
    outLinedBtnlabelStyle:{
        color:COLORS.Red,
        fontSize:16,
    },

    container: {
        backgroundColor: COLORS.Red1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 5,
    },
    backBtnContainer: {
        width:35,
        borderColor:COLORS.Black,
        borderWidth:1,
        borderRadius:5,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical:5,        
    },
});
