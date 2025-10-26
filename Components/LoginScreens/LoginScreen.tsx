import {View, Text, StyleSheet, TextInput, ScrollView, useWindowDimensions, Image, KeyboardAvoidingView, Platform} from 'react-native'
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context'
import LinearHomepage from '../../Layouts/LinearLayout'
import LoginForm from '../LoginForm/LoginForm'
import nasa from '../../assets/Images/nasa_logo.png'



export default function LoginScreen(){

    const {top} = useSafeAreaInsets()
    const {height , width} = useWindowDimensions()
    return(
      <LinearHomepage>
        <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? 'padding' : 'height'} 
        style={{flexGrow :1}}>
            <ScrollView 
            keyboardShouldPersistTaps='handled' 
            contentContainerStyle={{flexGrow : 1}}
            showsVerticalScrollIndicator ={false}>
            <View style={{paddingTop : top+5}}>
                <View style={[styles.topCenterBanner]}>

                    <Text style={styles.inheritFont}>Space</Text>
                    <Text style={styles.inheritLowerFont}>Cosmos</Text>


                    <View style={styles.sideShifter}> 
                    <Image source={nasa} style={styles.imgSM} />
                    <Text style={{fontStyle : "italic"}}> | Originals </Text>
                    </View>
                
                </View>
            </View>


        <View style={[styles.loginForms, {marginTop : top/1}]}>
            <LoginForm />
        </View>
        </ScrollView>
        </KeyboardAvoidingView>
    </LinearHomepage>
    )
}


const styles = StyleSheet.create({
    linearGrad : {
        flex : 1
    },
    inheritFont : {
        fontFamily : "Turret Road",
        color : "white",
        fontSize : 80,
    },
    inheritLowerFont : {
        fontFamily : "Turret Road",
        color : "white",
        fontSize : 40,
    },
    topCenterBanner : {
        flexDirection: "column",
        justifyContent : "center",
        alignItems : "center",
    },
    sideShifter : {
        width : "100%",
        alignItems : "center",
        flexDirection : "row",
        justifyContent : "flex-end",
        marginLeft : -10
    },  
    imgSM : {
        height : 70,
        width : 100,
        marginRight : -12,
        objectFit : "contain",
    },
    loginForms : {
        flexDirection : "column",
        justifyContent : "center",
        alignItems : "center",

    }

})