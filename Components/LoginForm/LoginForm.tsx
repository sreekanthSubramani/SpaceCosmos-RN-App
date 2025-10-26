import type {PropForHomePage} from '../../Types'
import {View, Text, TextInput, StyleSheet, useWindowDimensions,TouchableWithoutFeedback} from 'react-native'
import React, { useState } from 'react'
import {Input} from 'react-native-elements'
import Icon from 'react-native-vector-icons/MaterialIcons'
import {ContinueButton} from '../../Layouts/Pressables'
import SignUpBtn from '../Signup/SignupBtnModal'


export default function LoginForm(){

    const {height, width} = useWindowDimensions()
    const EmailIcon = <Icon name="alternate-email" size={20} color="black" />
    const PasswordIcon = <Icon name="password" size={20} color="black" />


    //for input trigger on focus on iOS / Android

    const [touched, setTouched] = useState(false)
    function touchedLabelChange():void{
        setTouched((prev)=> !prev)
    }
    function touchedLabelChangeBlur():void{
        setTouched((prev)=> !prev)
    }

    const [passwordTouch, setPassword] = useState(false)
    function touchedPasswordChange():void{
        setPassword((prev)=> !prev)
    }
    function touchedPasswordChangeBlur():void{
        setPassword((prev)=> !prev)
    }




    const userNamePlaceholder :string | null = "Enter Username"
    const passWordPlaceholder :string | null = "Enter Password"

    return(
        <>
        <View style={[styles.insideForms, { width : width / 1.2}]}>
                
            <View style={styles.fitInside}>
            <Text style={styles.signinFonts}>Sign in to explore 🧑🏻‍🚀</Text>
            </View>
            

            <View>
            <Input 
            placeholder={touched ? undefined :  userNamePlaceholder}
            leftIcon={EmailIcon}
            onFocus={touchedLabelChange}
            onBlur={touchedLabelChangeBlur}
            label= {touched ? "Username" : null} 
            labelStyle={{color : "rgb(255,255,255,1)"}}
            maxLength={30}
            inputMode='text'
            />
            </View>
            
            <Input 
            placeholder={passwordTouch ? undefined : passWordPlaceholder} 
            leftIcon={PasswordIcon}
            secureTextEntry={true}
            onFocus={touchedPasswordChange}
            onBlur={touchedPasswordChangeBlur}
            label= {passwordTouch ? "Password" : null} 
            labelStyle={{color : "rgb(255,255,255,1)", fontSize : 14}}
            maxLength={24}
            inputMode='text'
            />      

        </View>


        <View style={styles.mainBtnsWrapper}>
        <View style={styles.letsGoBtn}>
            <ContinueButton 
            text = "Let's Go 🚀"
            color = {['#4169e1', '#89CFF0']}
            />
        </View>

        <View>
            <SignUpBtn />
        </View>
        </View>
        </>
    )
}

const styles = StyleSheet.create({
    insideForms : {
        flexDirection : "column",
        gap : 30,
        backgroundColor : 'rgb(255,255,255,0.1)',
        paddingHorizontal : 10,
        height : "auto"
    },
    signinFonts : { 
        fontFamily : "Cedarville Cursive",
        fontSize : 32,
        color : "black",
    },
    fitInside : {
        width : "100%"
    },
    keyboardView : {
        flex : 1
    },
    txtInp : {
        borderWidth : 1,
        paddingHorizontal : 10,
        paddingVertical : 10,
        borderRadius : 10,
        borderColor : "rgb(255,255,255,1)",
        borderTopColor : 'rgb(255,255,255,0)'
    },
        txtInp1 : {
        borderWidth : 1,
        paddingHorizontal : 10,
        paddingVertical : 10,
        borderRadius : 10,
        borderColor : "rgb(255,255,255,1)",
        borderBottomColor : 'rgb(255,255,255,0)'
    },
    letsGoBtn : {
        marginTop : 10,
    },
    mainBtnsWrapper : {
        flexDirection : "column",
        paddingVertical : 20,
        gap : 20
    }
})