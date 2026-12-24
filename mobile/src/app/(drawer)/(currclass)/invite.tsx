import { inviteStudent } from "@/api/invitationHandler";
import { currClass } from "@/hooks/useClass"
import Toast from "@/interfaces/toast";
import { styles } from "@/styles/global"
import { colorPicker } from "@/styles/theme";
import { showToast } from "@/utils/toast";
import { useState } from "react";
import { Button, Text, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"

export default function Invite() {
    const { className } = currClass;
    
    const [identifier, setIdentifier] = useState<string>("");

    const onSubmit = async () => {
        const response = await inviteStudent(identifier, className);

        response.map((curr: Toast, index: number) => showToast(curr, index));
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} >
                <SafeAreaView style={{ paddingTop: 35, ...styles.panel }} >
                    <Text style={styles.title} >Create class</Text>
                    <Text style={styles.text} >Student username or email</Text>
                    <TextInput onChangeText={setIdentifier} style={styles.input} ></TextInput>

                    <Button title="Invite" onPress={onSubmit} color={colorPicker(4)} />
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}