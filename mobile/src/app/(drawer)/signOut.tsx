import { signOut } from "@/api/signOutHandler";
import { useEffect } from "react";
import { View } from "react-native";

export function SignOut(){
    const handler = async () => {
        await signOut();

        navigation.navigate("/");
    }

    useEffect(() => {
        handler();
    });

    return <View />
}