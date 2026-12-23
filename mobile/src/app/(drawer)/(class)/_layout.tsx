import { auth } from "@/hooks/useAuth";
import { NativeTabs } from "expo-router/native-tabs";

export default function AuthLayout(){
    return (
        <>
            <NativeTabs>
                <NativeTabs.Trigger name="classes" >
                    <NativeTabs.Trigger.Label>Classes</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="house" md="house" />
                </NativeTabs.Trigger>
                { auth.role === "student" ? (
                    <NativeTabs.Trigger name="invitations" >
                        <NativeTabs.Trigger.Label>Invitations</NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon sf="leaf" md="nest_eco_leaf" />
                    </NativeTabs.Trigger>
                ) : (
                    <></>
                )}

                { auth.role === "teacher" ? (
                    <NativeTabs.Trigger name="create">
                        <NativeTabs.Trigger.Label>Create class</NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon sf="environments" md="source_environment" />
                    </NativeTabs.Trigger>
                ) : (
                    <></>
                )}
            </NativeTabs>
        </>
    );
}