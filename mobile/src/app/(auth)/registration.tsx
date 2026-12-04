import { regist } from "@/api/registHandler";
import { useState } from "react";
import { Text, TextInput, Button } from "react-native";
import Toast from "react-native-toast-message";
import ToastOption from "../../interfaces/toast";
import { showToast } from "@/utils/toast";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "@/styles/authStyles";

export default function Registration(){
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");

    const onSubmit = async () => {
        const data = {
            username,
            email,
            password,
            confirmPassword
        }

        const response = await regist(data);

        response.map((curr: ToastOption, index: number) => showToast(curr, index));
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} >
                <SafeAreaView style={styles.panel} >
                    <Text>username</Text>
                    <TextInput onChangeText={setUsername} id="username" style={styles.input} ></TextInput>

                    <Text>email</Text>
                    <TextInput onChangeText={setEmail} id="email" style={styles.input} ></TextInput>

                    <Text>password</Text>
                    <TextInput onChangeText={setPassword} id="password" style={styles.input} ></TextInput>

                    <Text>confirm password</Text>
                    <TextInput onChangeText={setConfirmPassword} id="confirmPassword" style={styles.input} ></TextInput>

                    <Button title="Submit" onPress={onSubmit} ></Button>
                </SafeAreaView>
            </SafeAreaView>
            <Toast />
        </SafeAreaProvider>
    )
}