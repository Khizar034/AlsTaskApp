import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList, Modal } from "react-native";
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from "../../navigation/navigationPropTypes";
import Images from "../../assets/images";
import TaskListCard from "../../components/tasks/TaskListCard";
import COLORS from "../../utils/colors";
import TextField from "../../components/TextField";
import { useState, useEffect } from "react";
import Chip from "../../components/chip";
import dateUtils from "../../utils/dateUtils";
import { TaskFilterPopup } from "../../components/tasks/TaskFilterPopup";
import useAuthStore from "../../zustand/stores/authStore";
import { TaskSortPopup } from "../../components/tasks/TaskSortPopup";
type HomeScreenProps = NativeStackScreenProps<TabParamList, 'Home'>;
const quickFilters = ["Today", "This Week", "Next Week", "This Month", "Custom"]
const rawData = [
    {
        type: 'simple',
        Title: 'Test Name ABC',
        Priority: 'Critical',
        Status: 'In Progress',
        Task_Id: '8547',
        DueDate: '12 Apr, 2024',
        RecordNo: '1120242',
        RecordType: 'Transport',
    },
    {
        type: 'Appointment',
        Title: 'Test Name XYZ',
        Priority: 'High',
        Status: 'Cancelled',
        Task_Id: '1542',
        DueDate: '12 Apr, 2024',
        RecordNo: '1120242',
        RecordType: 'Load',
        ApptDate: '12 Apr, 2024',
        ApptStatus: 'New',
        ApptId: ''
    },
    {
        type: 'Move',
        Title: 'Test Name DEF',
        Priority: 'High',
        Status: 'Cancelled',
        Task_Id: '1542',
        DueDate: '12 Apr, 2024',
        RecordNo: '1120242',
        RecordType: 'Load',
        ChasisNo: '685476',
        Location: 'Lahore PAK',
        tripType: 'Pull Container'
    },

]
const Home = ({ navigation }: HomeScreenProps) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [quickFilter, setQuickFilter] = useState("Today");
    const [sortPopupVisible, setSortPopupVisible] = useState(false);
    const [filterPopupVisible, setFilterPopupVisible] = useState(false);
    const [sortBy, setSortBy] = useState("Assigned (Newest first)");
    const { isLoading, error, user, LogoutUser } = useAuthStore();


    const sortClickHandler = () => {
        setSortPopupVisible(true)
    }

    const filterClickHandler = () => {
        setFilterPopupVisible(true)
    }

    const renderQuikcFilters = ({ item, index }: { item: string, index: number }) => {
        return (
            <TouchableOpacity onPress={() => setQuickFilter(item)}>
                <Chip text={item} containerStyle={{ backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3, marginLeft: 1, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 }} txtStyles={{ color: COLORS.Black, fontWeight: '500', fontSize: 14, }} />
            </TouchableOpacity>
        )
    }

    const renderAgendaList = ({ item, index }: any) => {
        return (
            <View style={{ marginBottom: 10 }}>
                <TaskListCard title={item?.Title} onPress={() => { }} />
            </View>
        )
    }
    return (
        <View style={styles.container}>
            <View style={{ height: 20 }} />
            <View style={styles.rowStart}>
                <View style={{ width: "85%" }}>
                    <TextField
                        placeholder={"Search For Origin Port"}
                        value={searchTerm}
                        onChangeText={(text) => setSearchTerm(text)}
                        rightIcon={Images.Search}
                        rightIconPress={() => { }}                        
                        rowContainerStyle={{ backgroundColor: 'transparent', }}
                        mainContainer={{ paddingHorizontal: 10 }}
                    />
                </View>
                <TouchableOpacity onPress={filterClickHandler}>
                    <Image source={Images.Filter} style={styles.filterImage} />
                </TouchableOpacity>
            </View>
            <Text style={styles.title}>Agenda</Text>            
            <View style={styles.quickFiltersContainer}>
                <FlatList
                    data={quickFilters}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    renderItem={renderQuikcFilters}
                />
            </View>
            <Text style={[styles.title, { fontSize: 20 }]}>{quickFilter !== "Custom" && dateUtils.getRequiredDateRange(quickFilter)}</Text>
            <View style={[styles.rowSpaceBetweenCenter, { marginVertical: 10, paddingHorizontal: 5 }]}>
                <Text style={styles.taskCountLabel}>“18” results found</Text>
                <TouchableOpacity style={styles.rowEndCenter} onPress={sortClickHandler}>
                    <Text style={styles.taskCountLabel}>Sort By:<Text style={{ color: COLORS.Black2 }}>{sortBy} </Text></Text>
                    <Image source={Images.ChevronDown} style={styles.chevronImg} resizeMode="contain" />
                </TouchableOpacity>
            </View>
            <FlatList
                data={rawData}
                renderItem={renderAgendaList}
            />

            <TaskSortPopup
                modalVisible={sortPopupVisible}
                handleClose={() => {
                    setSortPopupVisible(false)
                }}
                   modalType="bottomSheet"
                selectedSorting={sortBy}
                onSelect={setSortBy}
            />
            <TaskFilterPopup
                modalVisible={filterPopupVisible}
                handleClose={() => {
                    setFilterPopupVisible(false)
                }}
                   modalType="bottomSheet"
                selectedSorting={sortBy}
                onSelect={setSortBy}
            />
        </View>
    )
}

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 5
    },
    title: {
        fontSize: 24,
        color: COLORS.Black,
        fontWeight: '600',
        paddingLeft: 10,
    },
    taskCountLabel: { fontSize: 14, color: COLORS.Gray2 },
    rowSpaceBetweenCenter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    rowEndCenter: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
    rowStart: { flexDirection: 'row', justifyContent: 'flex-start', },
    filterImage: { height: 45, width: 45, marginRight: 40 },
    quickFiltersContainer: { paddingLeft: 6, marginVertical: 10 },
    chevronImg: { height: 10, width: 10 }
    // chipContainer:(quickFilter:string,item:string)=>({ backgroundColor: quickFilter == item ? COLORS.Gray : COLORS.Gray3, marginLeft: 1, paddingVertical: 10, paddingHorizontal: 15, borderRadius: 10 })
})