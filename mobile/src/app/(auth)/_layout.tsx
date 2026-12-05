import { NativeTabs } from "expo-router/native-tabs";

export default function AuthLayout(){
    return (
        <NativeTabs>
            <NativeTabs.Trigger name="login" >
                <NativeTabs.Trigger.Label>Login</NativeTabs.Trigger.Label>
                 <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="registration" >
                <NativeTabs.Trigger.Label>Registration</NativeTabs.Trigger.Label>
                 <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}