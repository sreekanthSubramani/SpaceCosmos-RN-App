import {View, Text, TextInput, StyleSheet, useWindowDimensions,TouchableWithoutFeedback} from 'react-native'
import {ContinueButton} from '../../Layouts/Pressables'


export default function SignUpBtn(){


    return(
        <View>
            
            <ContinueButton 
            text='Get Started with Space Cosmos !'
            color={['#89CFF0', '#4169e1']}
            />
        
        </View>
    )
}

const styles = StyleSheet.create({

})