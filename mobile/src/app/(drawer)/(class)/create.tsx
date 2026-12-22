import { Button, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Create(){
    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <TextInput></TextInput>
                <Button title="OK" />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}