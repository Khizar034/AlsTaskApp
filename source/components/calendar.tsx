import React, { forwardRef } from 'react';
import {
    StyleSheet, View
} from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';

export const RichClanender = ()=> {
    return (        
            <CalendarPicker
            // startFromMonday={true}
            // allowRangeSelection={true}
            minDate={new Date(2024, 0, 1)}
            maxDate={new Date(2025, 11, 31)}
            todayBackgroundColor="#f2e6ff"
            selectedDayColor="#7300e6"
            selectedDayTextColor="#FFFFFF"            
            // onDateChange={onDateChange}
            weekdays={['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']}
                      
            // headerShown={false}
            
            // nextTitleStyle={{display:'none'}}
            // previousTitleStyle={{display:'none'}}
            nextComponent={null} // Remove the Next button
            // headerWrapperStyle={{display:'none'}}
          /> 
    )
};

const styles = StyleSheet.create({
    calenderCardStyles: {
        position: 'absolute',
        top: "8%",
        zIndex: 1000,
        width: '70%',
        // minwidth:'100%',
        borderRadius: 15,
        padding: 10,
        paddingHorizontal: 0,
        alignSelf: 'center',
    },
});
