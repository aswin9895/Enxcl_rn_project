import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, Pressable, Platform, PermissionsAndroid } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from '../../Components/CommonStyles/NewAddingStyle'
import { Controller, useForm } from 'react-hook-form'
import { Picker } from '@react-native-picker/picker'
import DateTimePicker from '@react-native-community/datetimepicker'
import Icon from 'react-native-vector-icons/FontAwesome';
import Toast from 'react-native-toast-message'
import { useNavigation, useRoute } from '@react-navigation/native'
import useStudentDatabase from '../../Hooks/useStudentDatabase'
import useCollegeDatabase from '../../Hooks/useCollegeDatabase'
import useCourseDatabase from '../../Hooks/useCourseDatabase'
import profile from '../../Assets/profile.png'
import { launchCamera } from 'react-native-image-picker'

const NewStudent = () => {

    const [imgUri, setImgUri] = useState(null)
    const [colleges, setColleges] = useState([])
    const [courses, setCourses] = useState([])
    const [selectedCollege, setSelectedCollege] = useState("")
    const { fetchCollegeData, dbCOllegeReady } = useCollegeDatabase()
    const { fetchData, dbReady } = useCourseDatabase()
    const { insertStudentData, updateStudentData } = useStudentDatabase()
    const navigation = useNavigation()
    const { insideEditStudent, editingData } = useRoute().params || {}
    const { control, handleSubmit, formState: { errors }, reset, setValue } = useForm()
    const [showDatePicker, setShowDatePicker] = useState(false)

    // setting value on edit
    useEffect(() => {
        if (insideEditStudent) {
            setValue("firstName", editingData?.firstName)
            setValue("lastName", editingData?.lastName)
            setValue("college", editingData?.college)
            setValue("rollNo", editingData?.rollNo)
            setValue("joiningDate", editingData?.joiningDate)
            setValue("profilePic", editingData?.profilePic)
            setImgUri(editingData?.profilePic)
            setSelectedCollege(editingData.college)
        }
    }, [])

    useEffect(() => {
        if (insideEditStudent) {
            if (editingData.college && selectedCollege) {
                setValue("course", editingData?.course)
            }
        }
    }, [selectedCollege])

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
        const filteredCourses = courses.filter(item => item.college == selectedCollege)
        setCourses(filteredCourses)
    }
    useEffect(() => {
        dbReady && fetchCourses()
    }, [dbReady, selectedCollege])

    const onSubmit = async (data) => {
        if (insideEditStudent) {
            try {
                const updatedData = { ...data, profilePic: imgUri }
                await updateStudentData(editingData.id, updatedData)
                Toast.show({
                    type: 'success',
                    text1: 'Student Updated Successfully!!'
                })
                navigation.replace("Tabs", { screen: "Students" })
                reset()
            } catch (error) {
                return error
            }
        } else {
            try {
                const updatedData = { ...data, profilePic: imgUri }
                await insertStudentData(updatedData)
                Toast.show({
                    type: 'success',
                    text1: 'Student Added Successfully!!'
                })
                navigation.replace("Tabs", { screen: "Students" })
                reset()
            } catch (error) {
                if (error.message.includes('UNIQUE constraint failed')) {
                    Toast.show({
                        type: 'error',
                        text1: 'Failed to Add',
                        text2: "A Student With Same Roll Number Already Exists"
                    });
                } else {
                    return error
                }
            }
        }
    }

    const handleCancel = () => {
        if (insideEditStudent) {
            reset()
            navigation.replace("Tabs", { screen: "Students" })
        } else {
            setImgUri("")
            reset()
        }
    }

    // image
    const requestPermission = async () => {
        if (Platform.OS == 'android') {
            await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.CAMERA,
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
            ])
        }
    }

    const captureImage = async () => {
        await requestPermission()
        const result = await launchCamera({
            mediaType: "photo",
            saveToPhotos: true
        })
        if (result.assets && result.assets.length > 0) {
            const uri = result.assets[0].uri
            setImgUri(uri)
        }
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                {
                    insideEditStudent ?
                        <Text style={styles.headingText}>Edit Student</Text>
                        :
                        <Text style={styles.headingText}>New Student</Text>
                }

                {/* profilePic pic */}
                <View style={styles.parentImgContainer}>
                    <View style={styles.imageContainer}>
                        <Controller control={control} name='profilePic' render={({ field: { onChange, value } }) => (
                            <Pressable onPress={captureImage}>
                                {imgUri ?
                                    <Image source={{ uri: imgUri }} style={styles.image} />
                                    :
                                    <Image source={profile} style={styles.image} />}
                            </Pressable>
                        )} />
                    </View>
                    {errors.profilePic && <Text style={styles.errorText}>{errors.profilePic.message}</Text>}
                    {imgUri &&
                        <Pressable onPress={() => setImgUri("")}>
                            <Icon name="trash" size={20} color="red" style={{ marginTop: 5 }} />
                        </Pressable>}
                </View>

                {/* Roll No */}
                <Text style={styles.textLabel}>Roll Number:</Text>
                <Controller control={control} name='rollNo' rules={{ required: "Roll Number is Required" }} render={({ field: { onChange, value } }) => (
                    <TextInput readOnly={insideEditStudent} placeholder='Roll Number' style={styles.textInput} onChangeText={onChange} value={value} />
                )} />
                {errors.rollNo && <Text style={styles.errorText}>{errors.rollNo.message}</Text>}

                {/* First Name */}
                <Text style={styles.textLabel}>First Name:</Text>
                <Controller control={control} name='firstName' rules={{ required: "First Name is Required" }} render={({ field: { onChange, value } }) => (
                    <TextInput placeholder='First Name' style={styles.textInput} onChangeText={onChange} value={value} />
                )} />
                {errors.firstName && <Text style={styles.errorText}>{errors.firstName.message}</Text>}

                {/* Last Name */}
                <Text style={styles.textLabel}>Last Name:</Text>
                <Controller control={control} name='lastName' rules={{ required: "Last Name is Required" }} render={({ field: { onChange, value } }) => (
                    <TextInput placeholder='Last Name' style={styles.textInput} onChangeText={onChange} value={value} />
                )} />
                {errors.lastName && <Text style={styles.errorText}>{errors.lastName.message}</Text>}

                {/* College */}
                <Text style={styles.textLabel}>College:</Text>
                <Controller control={control} name='college' rules={{ required: "College is Required" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.pickerContainer}>
                        <Picker selectedValue={value} onValueChange={(item) => {
                            onChange(item);
                            setSelectedCollege(item)
                            setValue("course","")
                        }} style={styles.picker} >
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
                        <Picker selectedValue={value} onValueChange={(item) =>
                            onChange(item)

                        } style={styles.picker} >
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

                {/* Joining Date */}
                <Text style={styles.textLabel}>Joining Date:</Text>
                <Controller control={control} name='joiningDate' rules={{ required: "Joining Date is Required" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.dateContainer}>
                        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                            <TextInput placeholder='Select Joining Date' value={value || ""} editable={false} style={styles.dateInput} />
                            <Icon name="calendar" size={20} color="#333" style={styles.searchicon} />
                        </TouchableOpacity>
                        {showDatePicker && (
                            <DateTimePicker value={value ? new Date(value) : new Date()} mode='date' display='default' onChange={(event, selectedDate) => {
                                setShowDatePicker(false)
                                if (selectedDate) {
                                    onChange(selectedDate.toISOString().split('T')[0])
                                }
                            }} />
                        )}
                    </View>
                )} />
                {errors.joiningDate && <Text style={styles.errorText}>{errors.joiningDate.message}</Text>}

                {/* Buttons */}
                <View style={styles.btnContainer}>
                    <TouchableOpacity style={styles.actionBtn} onPress={handleSubmit(onSubmit)}>
                        <Text style={styles.buttonText}>{insideEditStudent ? "Update" : "Save"}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.cancelBtn]} onPress={handleCancel}>
                        <Text style={[styles.buttonText, styles.cancelBtnText]}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default NewStudent
