import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './SearchBarStyle'
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SearchBar = ({ insideStudents, insideCourses, insideResults, search, studentData, courseData, resultData }) => {

    const [userRole, setUserRole] = useState("")
    const [count, setCount] = useState(0)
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

    // dataCounts
    useEffect(() => {
        let count = 0;
        if (insideStudents) {
            count = studentData.length
        } else if (insideCourses) {
            count = courseData.length
        } else if (insideResults) {
            count = resultData.length
        }
        setCount(count)
    }, [studentData, courseData, resultData])

    // new adding navigations
    const handleNavigation = () => {
        insideStudents ? navigation.navigate('NewStudent')
            :
            insideCourses ? navigation.navigate('NewCourse')
                :
                insideResults && navigation.navigate('NewResult')
    }

    
    // handleLogout
    const handleLogout = (id) => {
        Alert.alert(
            "Confirm Logout",
            "Are You Sure You Want To Logout?",
            [
                {
                    text: "Cancel",
                    onPress: () => console.log("Cancel Pressed"),
                    style: "cancel"
                },
                {
                    text: "Logout",
                    onPress: () => { navigation.navigate("Login") },
                    style: "destructive"
                }
            ],
            { cancelable: false }
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.countBtnContaiiner}>
                <View>
                    {
                        insideStudents ?
                            <Text style={styles.Heading}> Students <Text style={styles.countNumber}>{count}</Text></Text>
                            : insideCourses ?
                                <Text style={styles.Heading}> Courses <Text style={styles.countNumber}>{count}</Text></Text>
                                : insideResults &&
                                <Text style={styles.Heading}> Results <Text style={styles.countNumber}>{count}</Text></Text>
                    }
                </View>
                {userRole === "admin" &&
                    <View>
                        <TouchableOpacity style={styles.newBtn} onPress={handleNavigation}>
                            {
                                insideStudents ?
                                    <Text style={styles.newBtnText}>New Student</Text>
                                    : insideCourses ?
                                        <Text style={styles.newBtnText}>New Course</Text>
                                        : insideResults &&
                                        <Text style={styles.newBtnText}>Add Result</Text>
                            }
                        </TouchableOpacity>
                    </View>
                }
                {userRole === "representative" &&
                    <View>
                        <TouchableOpacity style={[styles.newBtn, styles.newBtnRep]} onPress={handleLogout}>
                            {
                                <Text style={styles.newBtnText}>Logout</Text>
                            }
                        </TouchableOpacity>
                    </View>
                }
            </View>
            <View style={styles.searchBarContainer}>
                <View style={styles.searchBoxContainer}>
                    <Icon name="search" size={20} color="#333" style={styles.searchicon} />
                    <TextInput placeholder={`Search ${insideStudents ? "Students" : insideCourses ? "Courses" : insideResults && "Results"}`} style={styles.searchBox} onChangeText={search} />
                </View>
            </View>

        </View>
    )
}

export default SearchBar