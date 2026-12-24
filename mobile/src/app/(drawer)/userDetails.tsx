import { getUserDetails } from "@/api/userDetailsHandler";
import Toast from "@/interfaces/toast";
import UserDetailsInterface from "@/interfaces/userDetails";
import { classesStyles } from "@/styles/classesStyles";
import { styles } from "@/styles/global";
import { showToast } from "@/utils/toast";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function UserDetails(){
    const router = useRouter();

    const [user, setUser] = useState<UserDetailsInterface>();

    const handler = async () => {
        const response = await getUserDetails(setUser, router);

        response.map((curr: Toast, index: number) => showToast(curr, index));
    }

    useEffect(() => {
        handler();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ ...styles.container, ...classesStyles.container }} >
                <SafeAreaView style={{ ...styles.panel, ...classesStyles.panel }}>
                    <Text style={styles.title} >username</Text>
                    <Text style={styles.text} >{user?.username}</Text>

                    <Text style={styles.title} >email</Text>
                    <Text style={styles.text} >{user?.email}</Text>

                    <Text style={styles.title} >role</Text>
                    <Text style={styles.text} >{user?.role}</Text>
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}