import { login } from "@/api/loginHandler";
import { useState } from "react";
import { View, Text, TextInput, StyleSheet, Button } from "react-native";

export default function Login(){
    const [identifier, setIdentifier] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const onSubmit = () => {
        const data = {
            identifier,
            password,
        }

        const response = login(data);
    }

    return (
        <View>
            <Text>identifier</Text>
            <TextInput onChangeText={setIdentifier} id="identifier" ></TextInput>

            <Text>password</Text>
            <TextInput secureTextEntry={true} onChangeText={setPassword} id="password" ></TextInput>

            <Button title="Submit" onPress={onSubmit} />
        </View>
    );
}

const styles = StyleSheet.create({

});