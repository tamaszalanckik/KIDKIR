import { styles } from "@/styles/global";
import { colorPicker } from "@/styles/theme";
import { Button, Text, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Create(){
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} >
                <SafeAreaView style={{ paddingTop: 35, ...styles.panel }} >
                    <Text style={styles.title} >Create class</Text>
                    <Text style={styles.text} >name</Text>
                    <TextInput style={styles.input} ></TextInput>

                    <Button title="Submit" color={colorPicker(4)} />
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}