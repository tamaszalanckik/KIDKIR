import { signOut } from "@/api/signOutHandler";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function SignOut(){
    const router = useRouter();

    const handler = async () => {
        await signOut();

        router.push("/");
    }

    useEffect(() => {
        handler();
    });

    return <View />
}