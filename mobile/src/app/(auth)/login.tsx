import { login } from "@/api/loginHandler";
import { showToast } from "@/utils/toast";
import { useRef, useState } from "react";
import Toast from "react-native-toast-message";
import ToastOption from "../../interfaces/toast";
import { Text, TextInput, Button } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "@/styles/authStyles";
import { colorPicker } from "@/styles/theme";

export default function Login(){
    const [identifier, setIdentifier] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const passwordFieldRef = useRef<any>(null);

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
                    <Text style={styles.title} >Login</Text>
                    <Text style={styles.text} >identifier</Text>
                    <TextInput onChangeText={setIdentifier} onSubmitEditing={() => { passwordFieldRef?.current?.focus(); }} placeholder="Your email or username" id="identifier" style={styles.input} ></TextInput>

                    <Text style={styles.text} >password</Text>
                    <TextInput secureTextEntry={true} onChangeText={setPassword} onSubmitEditing={onSubmit} ref={passwordFieldRef} placeholder="Your password" id="password" style={styles.input} ></TextInput>

                    <Button title="Submit" onPress={onSubmit} color={colorPicker(4)} />
                </SafeAreaView>
            </SafeAreaView>
            <Toast />
        </SafeAreaProvider>
    );
}