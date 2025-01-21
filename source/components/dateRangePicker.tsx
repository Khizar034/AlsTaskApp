import React, { useState } from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';
import DropdownPicker from 'react-native-dropdown-picker';
import { Calendar } from 'react-native-calendars';

interface DateRangePickerProps {
    visible: boolean;
    onClose: () => void;
    onApply: (dates: { startDate: string; endDate: string }) => void;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({ visible, onClose, onApply }) => {
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');
    const [month, setMonth] = useState<number | null>(null);
    const [year, setYear] = useState<number | null>(null);
    
    const months = Array.from({ length: 12 }, (_, i) => ({
        label: new Date(0, i).toLocaleString('default', { month: 'long' }),
        value: i + 1
    }));

    const years = Array.from({ length: 21 }, (_, i) => ({
        label: `${2020 + i}`,
        value: 2020 + i
    }));

    const handleApply = () => {
        onApply({ startDate, endDate });
        onClose();
    };

    const handleDateSelect = (day: { dateString: string }) => {
        if (!startDate) {
            setStartDate(day.dateString);
        } else if (startDate && !endDate) {
            if (day.dateString < startDate) {
                setEndDate(startDate);
                setStartDate(day.dateString);
            } else {
                setEndDate(day.dateString);
            }
        } else {
            setStartDate(day.dateString);
            setEndDate('');
        }
    };

    return (
        <Modal visible={visible} transparent animationType="slide">
            <View style={styles.modalView}>
                <View style={styles.row}>
                    <Text>Start Date: {startDate || 'Select'}</Text>
                    <Text>End Date: {endDate || 'Select'}</Text>
                </View>
                <View style={styles.row}>
                    <DropdownPicker
                        items={months}
                        placeholder="Select Month"
                        onChangeItem={item => setMonth(item.value)}
                    />
                    <DropdownPicker
                        items={years}
                        placeholder="Select Year"
                        onChangeItem={item => setYear(item.value)}
                    />
                </View>
                <Calendar
                    onDayPress={handleDateSelect}
                    markedDates={{
                        [startDate]: { selected: true, marked: true, selectedColor: 'blue' },
                        [endDate]: { selected: true, marked: true, selectedColor: 'blue' }
                    }}
                    minDate={year && month ? `${year}-${month}-01` : undefined}
                    maxDate={year && month ? `${year}-${month}-${new Date(year, month, 0).getDate()}` : undefined}
                />
                <View style={styles.buttonRow}>
                    <Button title="Cancel" onPress={onClose} />
                    <Button title="Apply" onPress={handleApply} />
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalView: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'white',
        padding: 20,
        margin: 20,
        borderRadius: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
});

export default DateRangePicker;
