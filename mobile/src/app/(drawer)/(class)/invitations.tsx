import { getClasses } from "@/api/classHandler";
import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import { classesStyles } from "@/styles/classesStyles";
import { styles } from "@/styles/global";
import { showToast } from "@/utils/toast";
import { useEffect, useState } from "react"
import { Button, ScrollView, Text } from "react-native";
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
            <SafeAreaView style={{ ...styles.container, ...classesStyles.container }} >
                <SafeAreaView style={{ ...styles.panel, ...classesStyles.panel }}>
                    <ScrollView style={{ paddingRight: 20 }} >
                    { invitations.length == 0 ? (
                        <SafeAreaView>
                            <Text style={styles.text} >No pending invitations available</Text>
                        </SafeAreaView>
                    ) : (
                        invitations.map(curr => 
                            <SafeAreaView style={classesStyles.class} key={curr.name + curr.teacherName} >
                                <Text style={styles.title} >{curr.name}</Text>
                                <Text style={styles.text} >{curr.teacherName}</Text>
                                <SafeAreaView>
                                    <Button title="Accept" />
                                    <Button title="Decline" />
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