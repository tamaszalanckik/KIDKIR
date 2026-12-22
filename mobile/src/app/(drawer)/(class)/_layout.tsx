import { NativeTabs } from "expo-router/native-tabs";

import Toast from "react-native-toast-message";

export default function AuthLayout(){
    return (
        <>
            <NativeTabs>
                <NativeTabs.Trigger name="classes" >
                    <NativeTabs.Trigger.Label>Classes</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="house" md="house" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="invitations" >
                    <NativeTabs.Trigger.Label>Invitations</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="leaf" md="nest_eco_leaf" />
                </NativeTabs.Trigger>
                <NativeTabs.Trigger name="create">
                    <NativeTabs.Trigger.Label>Create class</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="environments" md="source_environment" />
                </NativeTabs.Trigger>
            </NativeTabs>
            <Toast />
        </>
    );
}