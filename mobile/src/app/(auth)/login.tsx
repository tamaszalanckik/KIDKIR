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
            <TextInput onChangeText={setUsername} id="username" ></TextInput>

            <Text>email addres</Text>
            <TextInput onChangeText={setEmailAddress} id="email"></TextInput>

            <Text>password</Text>
            <TextInput secureTextEntry={true} onChangeText={setPassword} id="password" ></TextInput>

            <Text>password again</Text>
            <TextInput secureTextEntry={true} onChangeText={setPasswordAgain} id="password-again" ></TextInput>

            <Button title="Submit" onPress={onSubmit} />
        </View>
    );
}

const styles = StyleSheet.create({

});