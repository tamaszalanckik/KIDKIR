import { getClasses } from "@/api/classHandler";
import { handleInvitation } from "@/api/invitationHandler";
import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import { classesStyles } from "@/styles/classesStyles";
import { styles } from "@/styles/global";
import { colorPicker } from "@/styles/theme";
import { showToast } from "@/utils/toast";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react"
import { Button, ScrollView, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Invitations() {
    const router = useRouter();

    const [invitations, setInvitations] = useState<Class[]>([]);

    const handler = async () => {
        const response = await getClasses(setInvitations, "pending", router);

        response.map((curr: Toast, index: number) => showToast(curr, index));
    }

    const handleInvite = async (curr: Class, uriPath: string, method: "patch" | "delete") => {
        const response = await handleInvitation(curr, uriPath, method, router);

        response.map((curr: Toast, index: number) => showToast(curr, index));
        handler();
    }

    useEffect(() => {
        handler();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ ...styles.container, ...classesStyles.container }} >
                <SafeAreaView style={{ ...styles.panel, ...classesStyles.panel }}>
                    <ScrollView style={{ paddingRight: 20 }} >
                    { invitations.length === 0 ? (
                        <SafeAreaView>
                            <Text style={styles.text} >No pending invitations available</Text>
                        </SafeAreaView>
                    ) : (
                        invitations.map(curr => 
                            <SafeAreaView style={classesStyles.class} key={curr.className + curr.teacherName} >
                                <Text style={styles.title} >{curr.className}</Text>
                                <Text style={styles.text} >{curr.teacherName}</Text>
                                <SafeAreaView>
                                    <SafeAreaView style={classesStyles.buttonContainer} >
                                        <Button title="Accept" onPress={() => handleInvite(curr, "accept", "patch")} color={colorPicker(4)} />
                                    </SafeAreaView>
                                    <SafeAreaView style={classesStyles.buttonContainer} >
                                        <Button title="Decline" onPress={() => handleInvite(curr, "decline", "delete")} color={colorPicker(4)} />
                                    </SafeAreaView>
                                </SafeAreaView>
                            </SafeAreaView>
                        )
                    )}
                    </ScrollView>
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}