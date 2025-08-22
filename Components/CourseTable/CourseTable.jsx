import { View, Text, FlatList, TouchableOpacity, Image, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from '../CommonStyles/TableStyle'
import editLogo from '../../Assets/editBtn.png'
import deleteLogo from '../../Assets/deleteBtn.png'
import { useNavigation } from '@react-navigation/native'
import useCourseDatabase from '../../Hooks/useCourseDatabase'
import Toast from 'react-native-toast-message'

const CourseTable = ({ courseData, searchValue, courseFetch }) => {

    const [currentPage, setCurrentPage] = useState(1)
    const [selectedId, setSelectedId] = useState(null)
    const { deleteData, editData } = useCourseDatabase()
    const navigation = useNavigation()

    // action btn see
    const handleActionBtnSee = (id) => {
        setSelectedId(prevId => (prevId === id ? null : id))
    }

    // handledelete
    const handleDelete = (id) => {
        Alert.alert(
            "Confirm Delete",
            "Are you sure you want to delete this Course?",
            [
                {
                    text: "Cancel",
                    onPress: () => console.log("Delete cancelled"),
                    style: "cancel"
                },
                {
                    text: "Delete",
                    onPress: () => {
                        confirmDelete(id)
                    },
                    style: "destructive"
                }
            ],
            { cancelable: false }
        )
    }
    const confirmDelete = async (id) => {
        try {
            await deleteData(id)
            Toast.show({
                type: 'error',
                text1: "Course Deleted Successfully!!!"
            })
            setCurrentPage(1)
            courseFetch()
        } catch (error) {
            return error;
        }
    }

    // handleedit
    const handleEdit = async (id) => {
        try {
            const editingData = await editData(id)
            navigation.navigate("NewCourse", { insideEditCourse: true, editingData })
        } catch (error) {
            return error
        }
    }

    // handlesearch
    useEffect(() => {
        setCurrentPage(1)
    }, [searchValue])
    const searchData = courseData.filter((item) => {
        return (
            item.course.toLowerCase().includes(searchValue.toLowerCase()) ||
            item.college.toLowerCase().includes(searchValue.toLowerCase())
        )
    })

    // pagination
    const itemsPerPage = 10;
    const totalPages = Math.ceil(searchData ? searchData.length / itemsPerPage : currentPage);
    const currentPageLastIndex = currentPage * itemsPerPage;
    const currentPageFirstIndex = currentPageLastIndex - itemsPerPage;
    const visibleItem = searchData.slice(currentPageFirstIndex, currentPageLastIndex);

    const limiter = 3;
    const startPage = Math.max(1, currentPage - Math.floor(limiter / 2));
    const endPage = Math.min(totalPages, startPage + limiter - 1);
    const pageNumber = [];
    for (let i = startPage; i <= endPage; i++) {
        pageNumber.push(i);
    }
    const handleClick = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    // flatlist render
    const renderItem = ({ item }) => {
        const isSelected = selectedId === item.id
        return (
            <TouchableOpacity onPress={() => handleActionBtnSee(item.id)}>
                <View style={styles.itemContainer}>
                    <Text style={styles.listItems}>Course : <Text style={styles.listItemValue}>{item.course}</Text></Text>
                    <Text style={styles.listItems}>Duration : <Text style={styles.listItemValue}>{item.duration} Years</Text></Text>
                    <Text style={styles.listItems}>College : <Text style={styles.listItemValue}>{item.college}</Text></Text>
                    {isSelected && (
                        <View style={styles.btnContainer}>
                            <TouchableOpacity style={styles.actionBtn} onPress={() => handleEdit(item.id)}>
                                <Image source={editLogo} />
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.actionBtn, styles.deleteBtn]} onPress={() => handleDelete(item.id)}>
                                <Image source={deleteLogo} />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <View style={styles.container}>
            {/* <Text style={styles.heading}>Course Details</Text> */}
            {
                visibleItem.length > 0 ?
                    <FlatList
                        data={visibleItem}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        ListFooterComponent={
                            <View style={styles.paginationContainer}>
                                <View>
                                    <Text style={styles.pages}>Pages</Text>
                                </View>
                                {
                                    startPage > 1 &&
                                    <>
                                        <View>
                                            <TouchableOpacity style={styles.pageBtn} onPress={() => handleClick(1)}>
                                                <Text style={styles.pageBtnText}>1</Text>
                                            </TouchableOpacity>
                                        </View>
                                        <View style={styles.etcContainer}>
                                            <View style={styles.etcColumns}></View>
                                            <View style={styles.etcColumns}></View>
                                            <View style={styles.etcColumns}></View>
                                        </View>
                                    </>
                                }
                                {
                                    pageNumber?.map(numbers => (
                                        <View key={numbers}>
                                            <TouchableOpacity style={[styles.pageBtn, currentPage == numbers && styles.active]} onPress={() => handleClick(numbers)}>
                                                <Text style={styles.pageBtnText}>{numbers}</Text>
                                            </TouchableOpacity>
                                        </View>
                                    ))
                                }
                                {
                                    endPage < totalPages &&
                                    <>
                                        <View style={styles.etcContainer}>
                                            <View style={styles.etcColumns}></View>
                                            <View style={styles.etcColumns}></View>
                                            <View style={styles.etcColumns}></View>
                                        </View>
                                        <View>
                                            <TouchableOpacity style={styles.pageBtn} onPress={() => handleClick(totalPages)}>
                                                <Text style={styles.pageBtnText}>{totalPages}</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </>
                                }
                            </View>
                        }
                    />
                    :
                    <Text style={{ color: "red", textAlign: "center" }}>No Courses To Display</Text>
            }

        </View>
    )
}

export default CourseTable