import { View } from 'react-native'
import React, { useCallback, useState } from 'react'
import SearchBar from '../../Components/Searchbar/SearchBar'
import CourseTable from '../../Components/CourseTable/CourseTable'
import { useFocusEffect } from '@react-navigation/native'
import useCourseDatabase from '../../Hooks/useCourseDatabase'

const Courses = () => {

    const [courseData, setCourseData] = useState([])
    const [searchValue, setSearchValue] = useState("")    
    const { fetchData, dbReady } = useCourseDatabase()    

    // getting courses
    const courseFetch = async () => {
        const courses = await fetchData()
        setCourseData(courses)
    }
    useFocusEffect(
        useCallback(() => {
            dbReady && courseFetch()
        }, [dbReady])
    )

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <SearchBar insideCourses={true} search={setSearchValue} courseData={courseData}/>
            <CourseTable courseData={courseData} searchValue={searchValue} courseFetch={courseFetch}/>
        </View>
    )
}

export default Courses