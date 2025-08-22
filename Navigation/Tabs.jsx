import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Students from '../Screens/Students/Students'
import Results from '../Screens/Results/Results'
import { Image, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator, Alert } from "react-native"
import Courses from "../Screens/Courses/Courses"
import Settings from "../Screens/Settings/Settings"
import profileLogo from '../Assets/profilePhoto.png'
import { useNavigation } from "@react-navigation/native"
import { useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"

const Tab = createBottomTabNavigator()

const Tabs = () => {
    const [userName, setUsername] = useState("")
    const [userRole, setUserRole] = useState("")
    const [loading, setLoading] = useState(true)
    const navigation = useNavigation()

    useEffect(() => {
        const fetchUser = async () => {
            const fetchedData = await AsyncStorage.getItem("user")
            if (fetchedData) {
                const user = JSON.parse(fetchedData)
                setUsername(user.name)
                setUserRole(user.role)
            }
            setLoading(false)
        }
        fetchUser()
    }, [])

    // If still loading
    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" color="#000" />
            </View>
        )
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
        <Tab.Navigator screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
                let iconSource;

                if (route.name === "Students") {
                    iconSource = require("../Assets/studentLogo.png")
                } else if (route.name === "Results") {
                    iconSource = require("../Assets/resultLogo.png")
                } else if (route.name === "Courses") {
                    iconSource = require("../Assets/coursesLogo.png")
                } else if (route.name === "Settings") {
                    iconSource = require("../Assets/settings.png")
                }
                return (
                    <Image source={iconSource} style={{ width: size, height: size, tintColor: focused ? 'black' : 'gray' }} />
                )
            },
            tabBarActiveTintColor: "black",
            tabBarInactiveTintColor: "gray",
        })}>
            {userRole === "admin" && (
                <>
                    <Tab.Screen name='Students' component={Students}
                        options={{
                            headerRight: () => (
                                <View style={styles.userContainer}>
                                    <Image source={profileLogo} style={styles.profilePic} />
                                    <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                                        {userName}
                                    </Text>
                                </View>
                            )
                        }}
                    />
                    <Tab.Screen name='Courses' component={Courses}
                        options={{
                            headerRight: () => (
                                <View style={styles.userContainer}>
                                    <Image source={profileLogo} style={styles.profilePic} />
                                    <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                                        {userName}
                                    </Text>
                                </View>
                            )
                        }}
                    />
                    <Tab.Screen name='Results' component={Results}
                        options={{
                            headerRight: () => (
                                <View style={styles.userContainer}>
                                    <Image source={profileLogo} style={styles.profilePic} />
                                    <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                                        {userName}
                                    </Text>
                                </View>
                            )
                        }}
                    />
                    <Tab.Screen name='Settings' component={Settings}
                        options={{
                            headerRight: () => (
                                <TouchableOpacity onPress={handleLogout}>
                                    <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold", color: "red" }}>
                                        LogOut
                                    </Text>
                                </TouchableOpacity>
                            )
                        }}
                    />
                </>
            )}

            {userRole === "representative" && (
                <Tab.Screen name='Results' component={Results}
                    options={{
                        headerRight: () => (
                            <View style={styles.userContainer}>
                                <Image source={profileLogo} style={styles.profilePic} />
                                <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                                    {userName}
                                </Text>
                            </View>
                        )
                    }}
                />
            )}
        </Tab.Navigator>
    )
}

const styles = StyleSheet.create({
    userContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
    },
    profilePic: {
        width: 30,
        height: 30,
        borderWidth: 1,
        borderRadius: 15,
        marginRight: 10
    }
})

export default Tabs
