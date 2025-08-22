import { View, Text, Image, TextInput, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import ukuLogo from '../../Assets/headerLogo.png'
import styles from './LoginStyle'
import { Controller, useForm } from 'react-hook-form'
import users from '../../Utils/users.json'
import Toast from 'react-native-toast-message'
import { useNavigation, useRoute } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Icon from 'react-native-vector-icons/FontAwesome';

const Login = () => {

    const { control, handleSubmit, formState: { errors }, reset } = useForm()
    const navigation = useNavigation()
    const { insideFrgtPswd } = useRoute().params || {}
    // handleLoginSubmit
    const onSubmit = async (data) => {
        const existingUser = users.find(user => user.email == data.email && user.password == data.password)
        if (existingUser) {
            Toast.show({
                type: 'success',
                text1: 'Login Successfull',
            });
            await AsyncStorage.setItem('user', JSON.stringify(existingUser))
            existingUser.role === 'admin' ? navigation.replace('Tabs', { screen: 'Students' }) : existingUser.role === 'representative' && navigation.replace("Tabs", { screen: "Results" })
        } else {
            Toast.show({
                type: 'error',
                text1: 'Invalid Email / Password',
            });
        }
    }

    // handleNavigateToFrgtPswd
    const handleNavigateToFrgtPswd = () => {
        reset()
        navigation.navigate("Login", { insideFrgtPswd: true })
    }

    // handleNavigateToLogin
    const handleNavigateToLogin = () => {
        reset()
        navigation.navigate("Login", { insideFrgtPswd: false })

    }

    return (
        <View style={styles.container}>
            <View>
                <Image source={ukuLogo} style={styles.logoImg} />
            </View>
            <View style={styles.loginContainer}>
                <View>
                    {insideFrgtPswd ?
                        <Text style={styles.loginHeading}>Forgot Password</Text>
                        :
                        <Text style={styles.loginHeading}>Login</Text>
                    }
                </View>
                <View>
                    {/* email */}
                    <Controller control={control} name="email" rules={{ required: "Email is Required", pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: "Inavlid Email Address" } }} render={({ field: { onChange, value } }) => (
                        <View style={styles.inputContainer}>
                            <Icon name="envelope" size={20} style={styles.icon} />
                            <TextInput keyboardType='email-address' placeholder="Email" style={styles.input} onChangeText={onChange} value={value} />
                        </View>
                    )} />
                    {errors.email && <Text style={styles.errorMessage}>{errors.email.message}</Text>}

                    {/* Password */}
                    {!insideFrgtPswd &&
                        <>
                            <Controller control={control} name='password' rules={{ required: "Password is Required", minLength: { value: 6, message: "Password must be at least 6 characters" }, maxLength: { value: 12, message: "Password must not be more than 12 characters" } }} render={({ field: { onChange, value } }) => (
                                <View style={styles.inputContainer}>
                                    <Icon name="lock" size={20} style={styles.icon} />
                                    <TextInput keyboardType='default' secureTextEntry placeholder="Password" style={styles.input} onChangeText={onChange} value={value} />
                                </View>
                            )} />
                            {errors.password && <Text style={styles.errorMessage}>{errors.password.message}</Text>}
                        </>
                    }
                </View>
                <View>
                    {insideFrgtPswd ?
                        <TouchableOpacity style={styles.loginButton}>
                            <Text style={styles.buttonText}>Reset Password</Text>
                        </TouchableOpacity>
                        :
                        <TouchableOpacity style={styles.loginButton} onPress={handleSubmit(onSubmit)}>
                            <Text style={styles.buttonText}>Login</Text>
                        </TouchableOpacity>
                    }
                </View>
                <View style={styles.frgtContainer}>
                    {
                        insideFrgtPswd ?
                            <TouchableOpacity onPress={handleNavigateToLogin}>
                                <Text style={styles.frgtText}>Back To Login</Text>
                            </TouchableOpacity>
                            :
                            <TouchableOpacity onPress={handleNavigateToFrgtPswd}>
                                <Text style={styles.frgtText}>Forgot Password?</Text>
                            </TouchableOpacity>}
                </View>
            </View>
        </View>
    )
}

export default Login