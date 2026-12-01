import { login } from "@/api/loginHandler";
import { useState } from "react";
import { View, Text, TextInput, StyleSheet, Button } from "react-native";

export default function Login(){
    const [username, setUsername] = useState<string>("");
    const [emailAddress, setEmailAddress] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [passwordAgain, setPasswordAgain] = useState<string>("");

    const onSubmit = () => {
        const data = {
            username,
            emailAddress,
            password,
            passwordAgain   
        }

        const response = login(data);
    }

    return (
        <View>
            <Text>username</Text>
            <TextInput onChangeText={setUsername}></TextInput>

            <Text>email addres</Text>
            <TextInput onChangeText={setEmailAddress}></TextInput>

            <Text>password</Text>
            <TextInput onChangeText={setPassword}></TextInput>

            <Text>password again</Text>
            <TextInput onChangeText={setPasswordAgain}></TextInput>

            <Button title="Submit" onPress={onSubmit} />
        </View>
    );
}

const styles = StyleSheet.create({

});