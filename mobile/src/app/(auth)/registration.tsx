import { regist } from "@/api/registHandler";
import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function Registration(){
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");

    const onSubmit = () => {
        const data = {
            username,
            email,
            password,
            confirmPassword
        }

        const response = regist(data);
    }

    return (
        <View>
            <Text>username</Text>
            <TextInput onChangeText={setUsername} id="username" ></TextInput>

            <Text>email</Text>
            <TextInput onChangeText={setEmail} id="email" ></TextInput>

            <Text>password</Text>
            <TextInput onChangeText={setPassword} id="password" ></TextInput>

            <Text>confirm password</Text>
            <TextInput onChangeText={setConfirmPassword} id="confirmPassword" ></TextInput>

            <Button title="Submit" onPress={onSubmit} ></Button>
        </View>
    )
}