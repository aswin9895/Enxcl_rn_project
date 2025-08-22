import { View, Text, FlatList, TouchableOpacity, Image, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from '../CommonStyles/TableStyle'
import editLogo from '../../Assets/editBtn.png'
import deleteLogo from '../../Assets/deleteBtn.png'
import { useNavigation } from '@react-navigation/native'
import useResultDatabase from '../../Hooks/useResultDatabase'
import Toast from 'react-native-toast-message'
import AsyncStorage from '@react-native-async-storage/async-storage'

const ResultTable = ({ resultData, searchValue, fetchResult }) => {

    const [userRole, setUserRole] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedId, setSelectedId] = useState(null)
    const { deleteData, editData } = useResultDatabase()
    const navigation = useNavigation()

    // geting usertype
    useEffect(() => {
        const fetchUser = async () => {
            const fetchedData = await AsyncStorage.getItem("user")
            if (fetchedData) {
                const user = JSON.parse(fetchedData)
                setUserRole(user.role)
            }
        }
        fetchUser()
    }, [])

    // actionbtn see
    const handleActionBtnSee = (id) => {
        setSelectedId(prevId => (prevId === id ? null : id))
    }

    // handledelte
    const handleDelete = (id) => {
        Alert.alert(
            "Confirm Delete",
            "Are You Sure You Want To Delete This Result?",
            [
                {
                    text: "Cancel",
                    onPress: () => console.log("Cancel Pressed"),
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
                text1: 'Result Deleted Successfully',
            })
            setCurrentPage(1)
            fetchResult()
        } catch (error) {
            return error;
        }
    }

    // handleEdit
    const handleEdit = async (id) => {
        try {
            const editingData = await editData(id)
            navigation.navigate("NewResult", { insideEditResult: true, editingData })
        } catch (error) {
            return error
        }
    }

    // search
    useEffect(() => {
        setCurrentPage(1)
    }, [searchValue])
    const searchData = resultData.filter((item) => {
        return (
            item.student.toLowerCase().includes(searchValue.toLowerCase()) ||
            item.rollNo.toLowerCase().includes(searchValue.toLowerCase()) ||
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

    const renderItem = ({ item }) => {
        const isSelected = selectedId === item.id
        return (
            <TouchableOpacity onPress={() => handleActionBtnSee(item.id)}>
                <View style={styles.itemContainer}>
                    <Text style={styles.listItems}>Name : <Text style={styles.listItemValue}>{item.student}</Text></Text>
                    <Text style={styles.listItems}>Roll Number : <Text style={styles.listItemValue}>{item.rollNo}</Text></Text>
                    <Text style={styles.listItems}>Course : <Text style={styles.listItemValue}>{item.course}</Text></Text>
                    <Text style={styles.listItems}>College : <Text style={styles.listItemValue}>{item.college}</Text></Text>
                    <Text style={styles.listItems}>Final Score : <Text style={styles.listItemValue}>{item.score}%</Text></Text>
                    {isSelected && userRole === "admin" && (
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
            {/* <Text style={styles.heading}>Result Details</Text> */}
            {visibleItem.length > 0 ?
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
                <Text style={{ color: "red", textAlign: "center" }}>No Results To Display</Text>
            }
        </View>
    )
}

export default ResultTable