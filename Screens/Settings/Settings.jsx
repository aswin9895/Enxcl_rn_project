import { View, Text, TouchableOpacity, Pressable, Button } from 'react-native'
import React from 'react'
import styles from './SettingsStyle'
import { Controller, useForm } from 'react-hook-form'
import { Picker } from '@react-native-picker/picker'
import useCollegeDatabase from '../../Hooks/useCollegeDatabase'

const Settings = () => {

    const data = [
        { college: "Greenfield University", location: "New York" },
        { college: "Sunrise Institute of Technology", location: "San Francisco" },
        { college: "Bluewater College", location: "Chicago" },
        { college: "Horizon Academy", location: "Los Angeles" },
        { college: "Riverdale University", location: "Boston" },
    ];

    const { control, handleSubmit, formState: { errors }, reset } = useForm()
    const { insertData } = useCollegeDatabase()

    const handleFile = async () => {
        try {
            for (let item of data) {
                const inserted = await insertData(item);
                console.log("Data inserted successfully.", inserted);

            }
        } catch (error) {
            console.error("Insertion error:", error);
        }
    }

    const handleCancel = () => {
        reset()
    }

    return (
        <View style={{ flex: 1, backgroundColor: "white", padding: 16 }}>
            <Text style={styles.headingText}>Data Upload</Text>
            <View>
                {/* category */}
                <Text style={styles.labeltext}>Choose Category</Text>
                <Controller control={control} name='category' rules={{ required: "Choose Category To Upload" }} render={({ field: { onChange, value } }) => (
                    <View style={styles.pickerContainer}>
                        <Picker selectedValue={value} onValueChange={(item) => onChange(item)} style={styles.picker}>
                            <Picker.Item label='Choose Category' value="" enabled={false} />
                            <Picker.Item label='College' value={"college"} />
                            <Picker.Item label='Students' value={"students"} />
                            <Picker.Item label='Course' value={"course"} />
                            <Picker.Item label='Results' value={"results"} />
                        </Picker>
                    </View>
                )} />
                {errors.category && <Text style={styles.errorText}>{errors.category.message}</Text>}

                {/* file */}
                <Text style={styles.labeltext}>Choose File</Text>
                <Controller control={control} name='file' rules={{ required: "Choose a file to upload" }} render={({ field: { onChange, value } }) => (
                    <>
                        <Pressable style={styles.filePickerBtn}>
                            <Text style={styles.filePickerBtnText}>Pick a file</Text>
                        </Pressable>
                        {value && <Text style={styles.fileName}>{value.name}</Text>}
                    </>
                )}
                />
                {errors.file && <Text style={styles.errorText}>{errors.file.message}</Text>}


                {/* btn */}
                <View style={styles.btnContainer}>
                    <TouchableOpacity style={styles.actionBtn} onPress={handleFile}>
                        <Text style={styles.buttonText}>Upload</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, styles.cancelBtn]} onPress={handleCancel}>
                        <Text style={[styles.buttonText, styles.cancelBtnText]}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default Settings