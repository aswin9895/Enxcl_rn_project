import { View } from 'react-native'
import React, { useCallback, useState } from 'react'
import SearchBar from '../../Components/Searchbar/SearchBar'
import StudentTable from '../../Components/StudentTable/StudentTable'
import { useFocusEffect } from '@react-navigation/native'
import useStudentDatabase from '../../Hooks/useStudentDatabase'

const Students = () => {
  const [studentData, setStudentData] = useState([])
  const [searchValue, setSearchValue] = useState("")
  const { fetchStudentData, dbReady } = useStudentDatabase()

  // getting students
  const studentFetch = async () => {
    try {
      const students = await fetchStudentData()
      setStudentData(students)
    } catch (error) {
      return error
    }
  }
  useFocusEffect(
    useCallback(() => {
      dbReady && studentFetch()
    }, [dbReady])
  )

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <SearchBar insideStudents={true} search={setSearchValue} studentData={studentData} />
      <StudentTable searchvalue={searchValue} studentData={studentData} refreshData={studentFetch}/>
    </View>
  )
}

export default Students