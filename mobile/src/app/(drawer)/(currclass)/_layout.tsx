import { auth } from "@/hooks/useAuth";
import { NativeTabs } from "expo-router/native-tabs";

export default function CurrClassLayout(){
    return (
        <>
            <NativeTabs>
                <NativeTabs.Trigger name="classView" >
                    <NativeTabs.Trigger.Label>Class view</NativeTabs.Trigger.Label>
                    <NativeTabs.Trigger.Icon sf="house" md="house" />
                </NativeTabs.Trigger>
                { auth.role === "teacher" ? (
                    <NativeTabs.Trigger name="invite" >
                        <NativeTabs.Trigger.Label>Invite</NativeTabs.Trigger.Label>
                        <NativeTabs.Trigger.Icon sf="leaf" md="nest_eco_leaf" />
                    </NativeTabs.Trigger>
                ) : (
                    <></>
                )}
            </NativeTabs>
        </>
    );
}