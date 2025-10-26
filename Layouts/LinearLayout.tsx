import { ReactNode } from "react";
import LinearGradient from "react-native-linear-gradient";
import { StyleSheet } from "react-native"


interface LinearGradientLays{
    children : ReactNode,
    colors? : string[]
}

export default function LinearHomepage({children, colors = ["#4F7CD1","#cecacaff"]} :LinearGradientLays){
    return(
        <LinearGradient colors={colors} style={styles.fullView}>
            {children}
        </LinearGradient>
    )
}



const styles = StyleSheet.create({
    fullView : {
        flex : 1
    }
})