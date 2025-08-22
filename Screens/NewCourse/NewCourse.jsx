import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from '../../Components/CommonStyles/NewAddingStyle'
import { Controller, useForm } from 'react-hook-form'
import { Picker } from '@react-native-picker/picker'
import Toast from 'react-native-toast-message'
import { useNavigation, useRoute } from '@react-navigation/native'
import useCourseDatabase from '../../Hooks/useCourseDatabase'
import useCollegeDatabase from '../../Hooks/useCollegeDatabase'

const NewCourse = () => {

    const [colleges, setColleges] = useState([])
    const { control, handleSubmit, formState: { errors }, reset, setValue } = useForm()
    const { insertData, updateData } = useCourseDatabase()
    const { fetchCollegeData, dbCOllegeReady } = useCollegeDatabase()
    const navigation = useNavigation()
    const { insideEditCourse, editingData } = useRoute().params || {}

    // setting value on edit
    useEffect(() => {
        if (insideEditCourse) {
            setValue("course", editingData?.course)
            setValue("duration", JSON.stringify(editingData?.duration))
            setValue("college", editingData?.college)
        }
    }, [])

    // getting colleges
    const fetchColleges = async () => {
        const colleges = await fetchCollegeData()
        setColleges(colleges)
    }
    useEffect(() => {
        dbCOllegeReady && fetchColleges()
    }, [dbCOllegeReady])

    // onsubmit
    const onSubmit = async (data) => {
        if (insideEditCourse) {
            try {
                await updateData(editingData.id, data)
                Toast.show({
                    type: 'success',
                    text1: 'Course Updated Successfully',
                })
                navigation.replace("Tabs", { screen: "Courses" })
            } catch (error) {
                return error;
            }
        } else {
            try {
                await insertData(data)
                Toast.show({
                    type: 'success',
                    text1: 'Course Added Successfully',
                })
                navigation.replace("Tabs", { screen: "Courses" })
            } catch (error) {
                return error
            }
        }
        reset()
    }

    const handleCancel = () => {
        if (insideEditCourse) {
            navigation.replace("Tabs", { screen: "Courses" })
        }
        reset()
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                {
                    insideEditCourse ?
                        <Text style={styles.headingText}>Edit Course</Text>
                        :
                        <Text style={styles.headingText}>New Course</Text>
                }

                {/* Course name */}
                <Text style={styles.textLabel}>Course Name:</Text>
                <Controller control={control} name='course' rules={{ required: "Course Name is Required" }} render={({ field: { onChange, value } }) => (
                    <TextInput placeholder='Course Name' style={styles.textInput} onChangeText={onChange} value={value} />
                )} />
                {errors.course && <Text style={styles.errorText}>{errors.course.message}</Text>}

                {/* Duration */}
                <Text style={styles.textLabel}>Duration:</Text>
                <Controller control={control} name='duration' rules={{ required: "Duration is Required", pattern: { value: /^[0-9]+$/, message: "Duration Must Be In Number" } }} render={({ field: { onChange, value } }) => (
                    <TextInput keyboardType='numeric' placeholder='Duration In Years' style={styles.textInput} onChangeText={onChange} value={value} />
                )} />
                {errors.duration && <Text style={styles.errorText}>{errors.duration.message}</Text>}

                {/* College */}
                <Text style={styles.textLabel}>College:</Text>
                <Controller control={control} name='college' rules={{ required: "College is Required" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.pickerContainer}>
                        <Picker selectedValue={value} onValueChange={(item) => onChange(item)} style={styles.picker} >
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

                {/* Buttons */}
                <View style={styles.btnContainer}>
                    <TouchableOpacity style={styles.actionBtn} onPress={handleSubmit(onSubmit)}>
                        <Text style={styles.buttonText}>{insideEditCourse ? "Update" : "Save"}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.cancelBtn]} onPress={handleCancel}>
                        <Text style={[styles.buttonText, styles.cancelBtnText]}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default NewCourse
