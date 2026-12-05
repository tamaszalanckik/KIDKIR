import { regist } from "@/api/registHandler";
import { useRef, useState } from "react";
import { Text, TextInput, Button } from "react-native";
import Toast from "react-native-toast-message";
import ToastOption from "../../interfaces/toast";
import { showToast } from "@/utils/toast";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "@/styles/authStyles";
import { colorPicker } from "@/styles/theme";

export default function Registration(){
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");

    const emailFieldRef = useRef<any>(null);
    const passwordFieldRef = useRef<any>(null);
    const confirmPasswordFieldRef = useRef<any>(null);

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
                    <Text style={styles.title} >Registration</Text>
                    <Text style={styles.text} >username</Text>
                    <TextInput onChangeText={setUsername} onSubmitEditing={() => { emailFieldRef?.current?.focus(); }} placeholder="Your name" id="username" style={styles.input} ></TextInput>

                    <Text style={styles.text} >email</Text>
                    <TextInput onChangeText={setEmail} onSubmitEditing={() => { passwordFieldRef?.current?.focus(); }} ref={emailFieldRef} placeholder="Your email address" id="email" style={styles.input} ></TextInput>

                    <Text style={styles.text} >password</Text>
                    <TextInput secureTextEntry={true} onChangeText={setPassword} onSubmitEditing={() => { confirmPasswordFieldRef?.current?.focus(); }} ref={passwordFieldRef} placeholder="Your password" id="password" style={styles.input} ></TextInput>

                    <Text style={styles.text} >confirm password</Text>
                    <TextInput secureTextEntry={true} onChangeText={setConfirmPassword} onSubmitEditing={onSubmit} ref={confirmPasswordFieldRef} placeholder="Your password again" id="confirmPassword" style={styles.input} ></TextInput>

                    <Button title="Submit" onPress={onSubmit} color={colorPicker(4)} ></Button>
                </SafeAreaView>
            </SafeAreaView>
            <Toast />
        </SafeAreaProvider>
    )
}