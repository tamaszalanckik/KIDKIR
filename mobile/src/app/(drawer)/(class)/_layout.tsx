import { NativeTabs } from "expo-router/native-tabs";

import Toast from "react-native-toast-message";

export default function AuthLayout(){
    return (
        <>
            <NativeTabs>
                <NativeTabs.Trigger name="classes" >
                    <NativeTabs.Trigger.Label>Classes</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="square" md="square" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="invitations" >
                    <NativeTabs.Trigger.Label>Invitations</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="circle" md="circle" />
                </NativeTabs.Trigger>
            </NativeTabs>
            <Toast />
        </>
    );
}