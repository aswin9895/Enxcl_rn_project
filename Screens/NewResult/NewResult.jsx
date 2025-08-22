import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from '../../Components/CommonStyles/NewAddingStyle'
import { Controller, useForm } from 'react-hook-form'
import { Picker } from '@react-native-picker/picker'
import Toast from 'react-native-toast-message'
import { useNavigation, useRoute } from '@react-navigation/native'
import useResultDatabase from '../../Hooks/useResultDatabase'
import useStudentDatabase from '../../Hooks/useStudentDatabase'
import useCollegeDatabase from '../../Hooks/useCollegeDatabase'
import useCourseDatabase from '../../Hooks/useCourseDatabase'

const NewResult = () => {

    const [colleges, setColleges] = useState([])
    const [courses, setCourses] = useState([])
    const [students, setStudents] = useState([])
    const [selectedCollege, setSelectedCollege] = useState("")
    const [selectedCourse, setSelectedCourse] = useState("")
    const [selectedStudRollNo, setSelectedStudRollNo] = useState("")
    const { control, handleSubmit, formState: { errors }, reset, setValue } = useForm()
    const { insertData, updateData } = useResultDatabase()
    const { fetchStudentData } = useStudentDatabase()
    const { fetchCollegeData, dbCOllegeReady } = useCollegeDatabase()
    const { fetchData, dbReady } = useCourseDatabase()
    const navigation = useNavigation()
    const { insideEditResult, editingData } = useRoute().params || {}

    // setting value on edit
    useEffect(() => {
        if (insideEditResult && editingData) {
            setValue("college", editingData?.college)
            setSelectedCollege(editingData?.college)
            setValue("course", editingData?.course)
            setSelectedCourse(editingData?.course)
            setValue("rollNo", editingData?.rollNo)
            setSelectedStudRollNo(editingData?.rollNo)
            setValue("score", JSON.stringify(editingData?.score))
        }
    }, [insideEditResult])

    // getting colleges
    const fetchColleges = async () => {
        const colleges = await fetchCollegeData()
        setColleges(colleges)
    }
    useEffect(() => {
        dbCOllegeReady && fetchColleges()
    }, [dbCOllegeReady])


    // getting courses
    const fetchCourses = async () => {
        const courses = await fetchData()
        const filteredCourses = courses.filter(item => item.college === selectedCollege)
        setCourses(filteredCourses)
    }
    useEffect(() => {
        dbReady && selectedCollege && fetchCourses()
    }, [dbReady, selectedCollege])

    // Fetch students
    const fetchStudents = async () => {
        const allStudents = await fetchStudentData()
        const filteredStudents = allStudents.filter(item => item.college === selectedCollege && item.course === selectedCourse)
        setStudents(filteredStudents)
    }
    useEffect(() => {
        if (dbReady && selectedCollege && selectedCourse) {
            fetchStudents()
        }
    }, [selectedCollege, selectedCourse, dbReady])

    // set student name in Picker
    useEffect(() => {
        if (insideEditResult && students.length > 0) {
            const studentExists = students.find(s => s.rollNo === editingData?.rollNo)
            if (studentExists) {
                setValue("student", editingData?.rollNo)
            }
        }
    }, [students, insideEditResult])

    const onSubmit = async (data) => {
        if (insideEditResult) {
            try {
                const std = students.find(item => item.rollNo == selectedStudRollNo)
                const updatedData = { ...data, rollNo: selectedStudRollNo, student: (std.firstName + " " + std.lastName) }
                await updateData(editingData.id, updatedData)
                Toast.show({
                    type: 'success',
                    text1: 'Result Updated Successfully',
                })
                navigation.replace("Tabs", { screen: "Results" })
            } catch (error) {
                return error;
            }
        } else {
            try {
                const std = students.find(item => item.rollNo == selectedStudRollNo)
                const updatedData = { ...data, rollNo: selectedStudRollNo, student: (std.firstName + " " + std.lastName) }
                await insertData(updatedData)
                Toast.show({
                    type: 'success',
                    text1: 'Result Added Successfully',
                })
                navigation.replace("Tabs", { screen: "Results" })
            } catch (error) {
                return error;
            }
            reset()
        }
    }

    const handleCancel = () => {
        if (insideEditResult) {
            navigation.replace("Tabs", { screen: "Results" })
        }
        reset()
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                {
                    insideEditResult ?
                        <Text style={styles.headingText}>Edit Result</Text>
                        :
                        <Text style={styles.headingText}>Add Result</Text>
                }

                {/* College */}
                <Text style={styles.textLabel}>College:</Text>
                <Controller control={control} name='college' rules={{ required: "College is Required" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.pickerContainer}>
                        <Picker selectedValue={value} onValueChange={(item) => {
                            onChange(item);
                            setSelectedCollege(item)
                            setSelectedStudRollNo("")
                            // setValue("score","")
                        }}
                            style={styles.picker} >
                            <Picker.Item label='Select A College' value='' enabled={false} />
                            {
                                colleges?.length > 0 &&
                                colleges.map((item, i) => (
                                    <Picker.Item key={i} label={item.college} value={item.college} />
                                ))
                            }
                        </Picker>
                    </View>
                )} />
                {errors.college && <Text style={styles.errorText}>{errors.college.message}</Text>}

                {/* Course */}
                <Text style={styles.textLabel}>Course:</Text>
                <Controller control={control} name='course' rules={{ required: "Course is Required" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.pickerContainer}>
                        <Picker selectedValue={value} onValueChange={(item) => {
                            onChange(item);
                            setSelectedCourse(item);
                            setSelectedStudRollNo("")
                            // setValue("score","")
                        }} style={styles.picker} >
                            <Picker.Item label='Select A Course' value='' enabled={false} />
                            {
                                courses?.length > 0 &&
                                courses.map((item, i) => (
                                    <Picker.Item key={i} label={item.course} value={item.course} />
                                ))
                            }
                        </Picker>
                    </View>
                )} />
                {errors.course && <Text style={styles.errorText}>{errors.course.message}</Text>}

                {/* studentname */}
                <Text style={styles.textLabel}>Student Name:</Text>
                <Controller control={control} name='student' rules={{ required: "Student Name is Required" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.pickerContainer}>
                        <Picker selectedValue={value} onValueChange={(item) => {
                            onChange(item);
                            setSelectedStudRollNo(item)
                            // setValue("score","")
                        }} style={styles.picker} >
                            <Picker.Item label='Select A Student' value='' enabled={false} />
                            {
                                students?.length > 0 &&
                                students.map((item, i) => (
                                    <Picker.Item key={i} label={`${item.firstName + " " + item.lastName} (${item.rollNo})`} value={item?.rollNo} />
                                ))
                            }
                        </Picker>
                    </View>
                )} />
                {errors.student && <Text style={styles.errorText}>{errors.student.message}</Text>}

                {/* Roll No */}
                <Text style={styles.textLabel}>Roll Number:</Text>
                <Controller control={control} name='rollNo' render={({ field: { onChange, value } }) => (
                    <TextInput editable={false} placeholder='Roll Number' style={styles.textInput} onChangeText={onChange} value={selectedStudRollNo} />
                )} />
                {errors.rollNo && <Text style={styles.errorText}>{errors.rollNo.message}</Text>}

                {/* score */}
                <Text style={styles.textLabel}>Score:</Text>
                <Controller control={control} name='score' rules={{ required: "Score is Required", pattern: { value: /^[0-9]+$/, message: "Score Must Be In Number" } }} render={({ field: { onChange, value } }) => (
                    <TextInput keyboardType='numeric' placeholder='Percentage of Score' style={styles.textInput} onChangeText={onChange} value={value} />
                )} />
                {errors.score && <Text style={styles.errorText}>{errors.score.message}</Text>}

                {/* Buttons */}
                <View style={styles.btnContainer}>
                    <TouchableOpacity style={styles.actionBtn} onPress={handleSubmit(onSubmit)}>
                        <Text style={styles.buttonText}>{insideEditResult ? "Update" : "Save"}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.cancelBtn]} onPress={handleCancel}>
                        <Text style={[styles.buttonText, styles.cancelBtnText]}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default NewResult
