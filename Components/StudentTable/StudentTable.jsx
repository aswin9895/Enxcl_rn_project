import { View, Text, FlatList, TouchableOpacity, Image, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from '../CommonStyles/TableStyle'
import editLogo from '../../Assets/editBtn.png'
import deleteLogo from '../../Assets/deleteBtn.png'
import { useNavigation } from '@react-navigation/native'
import useStudentDatabase from '../../Hooks/useStudentDatabase'
import Toast from 'react-native-toast-message'

const StudentTable = ({ searchvalue, studentData, refreshData }) => {

  const [selectedId, setSelectedId] = useState(null)
  const [currentpage, setCurrentpage] = useState(1)
  const navigation = useNavigation()
  const { deleteData, editData } = useStudentDatabase()

  // showing action button
  const handleActionBtnSee = (id) => {
    setSelectedId(prevId => (prevId === id ? null : id))
  }

  // handleDelete
  const handleDelete = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are You Sure You Want To Delete This Student?",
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
          style: "destructive",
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
        text1: 'Student Deleted Successfully',
      })
      setCurrentpage(1)
      await refreshData()
    } catch (error) {
      return error
    }
  }

  // handleedit 
  const handleEdit = async (id) => {
    try {
      const editingData = await editData(id)
      navigation.navigate("NewStudent", { insideEditStudent: true, editingData })
    } catch (error) {
      return error
    }
  }


  // searchFunction
  useEffect(() => {
    setCurrentpage(1)
  }, [searchvalue])
  const searchData = studentData?.filter((item) => {
    const fullName = `${item.firstName} ${item.lastName}`;
    return (
      item.rollNo.toLowerCase().includes(searchvalue.toLowerCase()) ||
      item.course.toLowerCase().includes(searchvalue.toLowerCase()) ||
      item.college.toLowerCase().includes(searchvalue.toLowerCase()) ||
      fullName.toLowerCase().includes(searchvalue.toLowerCase())
    );
  });

  // pagination
  const itemsPerPage = 10;
  const totalPage = Math.ceil(searchData ? searchData.length / itemsPerPage : currentpage);
  const currentPageLastItemIndex = currentpage * itemsPerPage;
  const currentPageFirstItemIndex = currentPageLastItemIndex - itemsPerPage;
  const visibleItem = searchData?.slice(currentPageFirstItemIndex, currentPageLastItemIndex)

  const limiter = 3
  const startPage = Math.max(1, currentpage - Math.floor(limiter / 2));
  const endPage = Math.min(totalPage, startPage + limiter - 1);
  const pageNumber = []
  for (let i = startPage; i <= endPage; i++) {
    pageNumber.push(i)
  }
  const handleClick = (pageNumber) => {
    setCurrentpage(pageNumber)
  }


  const renderItem = ({ item }) => {
    const isSelected = selectedId === item.id
    return (
      <TouchableOpacity onPress={() => handleActionBtnSee(item.id)}>
        <View style={styles.itemContainer}>
          <Text style={styles.listItems}>Name : <Text style={styles.listItemValue}>{item.firstName + " " + item.lastName}</Text></Text>
          <Text style={styles.listItems}>Roll Number : <Text style={styles.listItemValue}>{item.rollNo}</Text></Text>
          <Text style={styles.listItems}>Course : <Text style={styles.listItemValue}>{item.course}</Text></Text>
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
      {/* <Text style={styles.heading}>Student Details</Text> */}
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
                  pageNumber?.map(pageNumbers => (
                    <View key={pageNumbers}>
                      <TouchableOpacity style={[styles.pageBtn, currentpage == pageNumbers && styles.active]} onPress={() => handleClick(pageNumbers)}>
                        <Text style={styles.pageBtnText}>{pageNumbers}</Text>
                      </TouchableOpacity>
                    </View>
                  ))
                }
                {
                  endPage < totalPage &&
                  <>
                    <View style={styles.etcContainer}>
                      <View style={styles.etcColumns}></View>
                      <View style={styles.etcColumns}></View>
                      <View style={styles.etcColumns}></View>
                    </View>
                    <View>
                      <TouchableOpacity style={styles.pageBtn} onPress={() => handleClick(totalPage)}>
                        <Text style={styles.pageBtnText}>{totalPage}</Text>
                      </TouchableOpacity>
                    </View>
                  </>
                }
              </View>
            }
          />
          :
          <Text style={{ color: "red", textAlign: "center" }}>No Students To Display</Text>
      }
    </View>
  )
}

export default StudentTable