import { getClasses } from "@/api/classHandler";
import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import { showToast } from "@/utils/toast";
import { useEffect, useState } from "react"
import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Invitations() {
    const [invitations, setInvitations] = useState<Class[]>([]);

    useEffect(() => {
        const handler = async () => {
            const response = await getClasses(setInvitations, "classes/invitations");

            response.map((curr: Toast, index: number) => showToast(curr, index));
        }

        handler();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView>
            { invitations.length == 0 ? (
                <SafeAreaView>
                    <Text>No pending invitations available</Text>
                </SafeAreaView>
            ) : (
                invitations.map(curr => 
                <SafeAreaView>
                    <Text>{curr.name}</Text>
                    <Text>{curr.teacherName}</Text>
                </SafeAreaView>
                )
            )}
            </SafeAreaView>
        </SafeAreaProvider>
    )
}