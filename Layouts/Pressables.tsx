import {View, Text, Button, StyleSheet, Pressable, Platform, useWindowDimensions} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import type {PropForHomePage} from '../Types' 




//text - Let's Go ! 🚀

export function ContinueButton({text, color}:PropForHomePage){

    const {width} = useWindowDimensions()

    return(
        <Pressable 
        android_ripple={{color : 'rgba(255,255,255,0.3)', borderless : false}}
        style={({pressed}):any=>([styles.paddingPressable,
            { opacity: pressed ? 0.9 : null,}
        ])}>
        <LinearGradient colors={color ?? ['#4169e1', '#89CFF0']} style={styles.continueBtn} >
                <Text style={styles.insideText}>{text}</Text>
        </LinearGradient>
        </Pressable>
    )
}

export function SignupButton(){
    return(
        <Pressable>
            <View>
                
            </View>
        </Pressable>
    )
}


const styles = StyleSheet.create({
    paddingPressable : {
        borderRadius: 30,
        overflow: Platform.OS === 'ios' ? 'visible' : 'hidden',
    },
    insideText : {
        color : "rgb(255,255,255,0.8)", 
        fontFamily : "Turret Road", 
        paddingHorizontal : 20,
        fontSize : 20
    },
    continueBtn : {
        height : 40, 
        textAlign : "center",
        borderRadius : 30,
        alignItems : "center",
        justifyContent : "center",
        elevation : 10,
        shadowColor : "#000",
        shadowOffset : {width : 0, height : 6},
        shadowOpacity : 0.3,
        shadowRadius : 6,
    }
})