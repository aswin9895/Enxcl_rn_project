import { View } from 'react-native'
import React, { useCallback, useState } from 'react'
import SearchBar from '../../Components/Searchbar/SearchBar'
import ResultTable from '../../Components/ResultTable/ResultTable'
import useResultDatabase from '../../Hooks/useResultDatabase'
import { useFocusEffect } from '@react-navigation/native'

const Results = () => {
  const [searchValue, setSearchValue] = useState("")
  const [resultData, setResultData] = useState([])
  const { fetchData, dbReady } = useResultDatabase()
  console.log("resd", resultData);

  const fetchResult = async () => {
    try {
      const results = await fetchData()      
      setResultData(results)
    } catch (error) {
      return error
    }
  }

  useFocusEffect(
    useCallback(() => {
      dbReady && fetchResult()
    }, [dbReady])
  )

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <SearchBar insideResults={true} search={setSearchValue} resultData={resultData}/>
      <ResultTable resultData={resultData} searchValue={searchValue} fetchResult={fetchResult}/>
    </View>
  )
}

export default Results