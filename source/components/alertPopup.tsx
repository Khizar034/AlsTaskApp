import { View, Text, TouchableOpacity, StyleSheet, Platform, ViewStyle, TextStyle, StyleProp, DimensionValue, Image, Modal } from 'react-native';
import React from 'react';
import Images from '../assets/images';
import COLORS from '../utils/colors';


interface SimpleAlertMessagePopupProps {
    modalVisible: boolean;
    handleClose: () => void;
    AppModalTitle?: string;
    modalStyle?: StyleProp<ViewStyle>;
    AppModalDescription?: string;
    outlinedRedButton?: boolean;
    btnText?: string;
    outlined?: boolean;
    AppModalDescriptionComponent?: React.ComponentType;
}

export const SimpleAlertMessagePopup: React.FC<SimpleAlertMessagePopupProps> = ({
    modalVisible,
    handleClose,
    AppModalTitle,
    modalStyle,
    AppModalDescription,
    outlinedRedButton,
    btnText,
    outlined,
    AppModalDescriptionComponent
}) => {
    const getButton = () => {
        if (outlinedRedButton) {
            return (
                <TouchableOpacity
                    style={[
                        styles.btnLogin,
                    ]}
                    onPress={handleClose}>
                    <Text style={[styles.btnClose, { color: COLORS.Red }]}>{btnText ?? "Login account"}</Text>
                </TouchableOpacity>
            );
        } else if (outlined) {
            return (
                <TouchableOpacity onPress={handleClose}>
                    <Text style={styles.btnClose}> x Close</Text>
                </TouchableOpacity>
            );
        } else {
            return (
                <TouchableOpacity onPress={handleClose}>
                    <Text style={styles.btnClose}> x Close</Text>
                </TouchableOpacity>
            );
        }
    };

    return (
        <Modal visible={modalVisible} transparent={true} animationType="fade">
            <View style={styles.centeredView}>
                <View style={[styles.modalView, modalStyle]}>
                    <View style={{ alignItems: 'center', position: 'relative' }}>
                        <Image source={Images.Success} style={{ width: 50, height: 50 }} />
                        <Text
                            style={[
                                styles.modalTitle,
                                { textAlign: 'center', color: COLORS.Black, fontSize: 24 },
                            ]}>
                            {AppModalTitle}
                        </Text>
                        <View style={{ height: 10 }} />
                        {AppModalDescriptionComponent ? (
                            <AppModalDescriptionComponent />
                        ) : (
                            <Text
                                style={[
                                    { width: '85%', textAlign: 'center', color: COLORS.Gray2, fontSize: 14 },
                                ]}>
                                {AppModalDescription}
                            </Text>
                        )}
                        <View
                            style={[
                                { marginTop: AppModalDescription ? 25 : 35, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
                            ]}>
                            {getButton()}
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};


// LOGOUT POPUP

interface StartTaskPopupProps {
    modalVisible: boolean;    
    handleClose: () => void;
    AppModalTitle?: string;            
    btnText?: string;
}

export const StartTaskPopup: React.FC<LogoutPopupProps> = ({
    modalVisible,    
    handleClose,
    AppModalTitle,      
    btnText,
}) => {
   

    return (
        <Modal visible={modalVisible} transparent={true} animationType="fade">
            <View style={styles.centeredView}>
                <View style={[styles.modalView]}>
                <View style={{ alignItems: 'flex-end', position: 'relative' }}>

                    </View>
                    <View style={{ alignItems: 'center', position: 'relative' }}>
                        <Text
                            style={[
                                styles.modalTitle,
                                { textAlign: 'center', color: COLORS.Black, fontSize: 16 },
                            ]}>
                            {AppModalTitle}
                        </Text>
                        <View style={{ height: 20 }} />                        
                            <TouchableOpacity
                                style={[
                                    styles.btnLogout,
                                ]}
                                // onPress={handleLogout}
                                >
                                <Text style={[styles.btnClose, { fontSize: 14, color: COLORS.White }]}>{btnText ?? "Logout"}</Text>
                            </TouchableOpacity>                        
                            {/* Cancel text */}
                        <View style={{ height: 20 }} />                        
                            <TouchableOpacity
                                style={[
                                    // styles.btnLogout,
                                ]}
                                onPress={handleClose}>
                                <Text style={[styles.btnClose, { fontSize: 14, color: COLORS.Gray1,fontWeight:'600' }]}>Cancel</Text>
                            </TouchableOpacity>                        
                    </View>
                </View>
            </View>
        </Modal>
    );
};



// here is 
interface LogoutPopupProps {
    modalVisible: boolean;
    handleLogout: () => void;
    handleClose: () => void;
    AppModalTitle?: string;            
    btnText?: string;
}

export const LogoutPopup: React.FC<LogoutPopupProps> = ({
    modalVisible,
    handleLogout,
    handleClose,
    AppModalTitle,      
    btnText,
}) => {
   

    return (
        <Modal visible={modalVisible} transparent={true} animationType="fade">
            <View style={styles.centeredView}>
                <View style={[styles.modalView]}>
                    <View style={{ alignItems: 'center', position: 'relative' }}>
                        <Text
                            style={[
                                styles.modalTitle,
                                { textAlign: 'center', color: COLORS.Black, fontSize: 16 },
                            ]}>
                            {AppModalTitle}
                        </Text>
                        <View style={{ height: 20 }} />                        
                            <TouchableOpacity
                                style={[
                                    styles.btnLogout,
                                ]}
                                onPress={handleLogout}>
                                <Text style={[styles.btnClose, { fontSize: 14, color: COLORS.White }]}>{btnText ?? "Logout"}</Text>
                            </TouchableOpacity>                        
                            {/* Cancel text */}
                        <View style={{ height: 20 }} />                        
                            <TouchableOpacity
                                style={[
                                    // styles.btnLogout,
                                ]}
                                onPress={handleClose}>
                                <Text style={[styles.btnClose, { fontSize: 14, color: COLORS.Gray1,fontWeight:'600' }]}>Cancel</Text>
                            </TouchableOpacity>                        
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Optional: semi-transparent background for better focus
    },
    modalView: {
        backgroundColor: COLORS.White,
        borderRadius: 20,
        padding: 5,
        width: '88%',
        paddingVertical: 15,
        alignItems: 'center',
    },
    modalTitle: {
        marginTop: 15,
        width: '85%',
    },

    btnClose: { color: COLORS.Gray2, fontSize: 18 },
    btnLogin: {
        alignSelf: 'center',
        paddingVertical: 5,
        width: '60%',
        backgroundColor: COLORS.White,
        alignItems: 'center',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.Red
    },
    btnLogout: {
        alignSelf: 'center',
        paddingVertical: 10,
        // width: '50%',
        paddingHorizontal:40,
        backgroundColor: COLORS.Red1,
        alignItems: 'center',
        borderRadius: 10,
    }
});
