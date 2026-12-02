import { Tabs } from "expo-router";

export default function AuthLayout(){
    return (
        <Tabs>
            <Tabs.Screen name="login" options={{
                title: "Login"
            }}/>
            <Tabs.Screen name="registration" options={{
                title: "Registration"
            }} />
        </Tabs>
    );
}