import { createClass } from "@/api/createClassHandler";
import Toast from "@/interfaces/toast";
import { styles } from "@/styles/global";
import { colorPicker } from "@/styles/theme";
import { showToast } from "@/utils/toast";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Create(){
    const router = useRouter();

    const [name, setName] = useState<string>("");

    const onSubmit = async () => {
        const response = await createClass(name, router);
        
        response.map((curr: Toast, index: number) => showToast(curr, index));
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} >
                <SafeAreaView style={{ paddingTop: 35, ...styles.panel }} >
                    <Text style={styles.title} >Create class</Text>
                    <Text style={styles.text} >name</Text>
                    <TextInput onChangeText={setName} style={styles.input} ></TextInput>

                    <Button title="Submit" onPress={onSubmit} color={colorPicker(4)} />
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}