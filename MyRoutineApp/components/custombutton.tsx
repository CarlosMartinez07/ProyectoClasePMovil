import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type CustomButtonProps = {
    //tipo de dato: cadena
    title: string;
    //tipo de dato: funcion vacia o metodo
    onPressButton: () => void;
    //tipo: union de literales
    variant?: "primary" | "secondary" | "tertiary"
    disabled?: boolean;
    //tipo: literal
    //variant:"primary"
}

export default function CustomButton({title, onPressButton, variant, disabled=false}: CustomButtonProps){

    return(
        <Pressable 
        style={styles.button} 
        onPress={onPressButton} 
        disabled={disabled}>
            <Text style={styles.buttonText}>{title}</Text>

        </Pressable>
    )
}

const gestStyles = (variant: "primary" | "secondary" | "tertiary") => {
    
}

const styles = StyleSheet.create({
    button:{
        backgroundColor: 'navy' ,
        padding: 12,
        marginTop: 10,
        width: 150,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText:{
        color: 'white',
        fontWeight: '500'
    }
})