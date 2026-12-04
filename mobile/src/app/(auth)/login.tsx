import { login } from "@/api/loginHandler";
import { showToast } from "@/utils/toast";
import { useState } from "react";
import Toast from "react-native-toast-message";
import ToastOption from "../../interfaces/toast";
import { View, Text, TextInput, StyleSheet, Button } from "react-native";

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
        <>
            <View>
                <Text>identifier</Text>
                <TextInput onChangeText={setIdentifier} id="identifier" ></TextInput>

                <Text>password</Text>
                <TextInput secureTextEntry={true} onChangeText={setPassword} id="password" ></TextInput>

                <Button title="Submit" onPress={onSubmit} />
            </View>
            <Toast />
        </>
    );
}

const styles = StyleSheet.create({

});