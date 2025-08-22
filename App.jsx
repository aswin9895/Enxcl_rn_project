import React, { useEffect, useState } from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer, useRoute } from '@react-navigation/native'
import Toast from 'react-native-toast-message'
import Tabs from './Navigation/Tabs'
import Login from './Screens/Login/Login'
import NewStudent from './Screens/NewStudent/NewStudent'
import NewCourse from './Screens/NewCourse/NewCourse'
import NewResult from './Screens/NewResult/NewResult'
import { Image, StyleSheet, Text, View } from 'react-native'
import profileLogo from './Assets/profilePhoto.png'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function App() {

  const [userName, setUsername] = useState("")
  const Stack = createNativeStackNavigator()

  useEffect(() => {
    const fetchuser = async () => {
      const fetchedData = await AsyncStorage.getItem("user")
      fetchedData &&
        setUsername(JSON.parse(fetchedData).name)
    }
    fetchuser()
  }, [])
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Login'>
          <Stack.Screen name='Login' component={Login} options={{ headerShown: false }} />
          <Stack.Screen name='NewStudent' component={NewStudent} options={({ route }) => ({
            title: `${route.params?.insideEditStudent ? "Edit" : "New"} Student`, headerRight: () => (
              <View style={styles.userContainer}>
                <Image source={profileLogo} style={styles.profilePic} />
                <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                  {userName}
                </Text>
              </View>
            )
          })} />
          <Stack.Screen name='NewCourse' component={NewCourse} options={({ route }) => ({
            title: `${route.params?.insideEditStudent ? "Edit" : "New"} Course`, headerRight: () => (
              <View style={styles.userContainer}>
                <Image source={profileLogo} style={styles.profilePic} />
                <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                  {userName}
                </Text>
              </View>
            )
          })} />
          <Stack.Screen name='NewResult' component={NewResult} options={({ route }) => ({
            title: `${route.params?.insideEditResult ? "Edit" : "Add"} Result`, headerRight: () => (
              <View style={styles.userContainer}>
                <Image source={profileLogo} style={styles.profilePic} />
                <Text style={{ marginRight: 10, fontSize: 16, fontWeight: "bold" }}>
                  {userName}
                </Text>
              </View>
            )
          })} />
          <Stack.Screen name='Tabs' component={Tabs} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </>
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

