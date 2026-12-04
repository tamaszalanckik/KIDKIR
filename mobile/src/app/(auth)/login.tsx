import { login } from "@/api/loginHandler";
import { showToast } from "@/utils/toast";
import { useState } from "react";
import Toast from "react-native-toast-message";
import ToastOption from "../../interfaces/toast";
import { Text, TextInput, Button } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "@/styles/authStyles";

export default function Login(){
    const [identifier, setIdentifier] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const onSubmit = async () => {
        const data = {
            identifier,
            password,
        }

        const response = await login(data);

        response.map((curr: ToastOption, index: number) => showToast(curr, index));
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container} >
                <SafeAreaView style={styles.panel} >
                    <Text>identifier</Text>
                    <TextInput onChangeText={setIdentifier} id="identifier" style={styles.input} ></TextInput>

                    <Text>password</Text>
                    <TextInput secureTextEntry={true} onChangeText={setPassword} id="password" style={styles.input} ></TextInput>

                    <Button title="Submit" onPress={onSubmit} />
                </SafeAreaView>
            </SafeAreaView>
            <Toast />
        </SafeAreaProvider>
    );
}