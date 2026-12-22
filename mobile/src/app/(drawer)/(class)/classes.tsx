import { getClasses } from "@/api/classHandler";
import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import { showToast } from "@/utils/toast";
import { useEffect, useState } from "react"
import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Classes() {
    const [classes, setClasses] = useState<Class[]>([]);

    useEffect(() => {
        const handler = async () => {
            const response = await getClasses(setClasses, "classes");
            
            response.map((curr: Toast, index: number) => showToast(curr, index));
        }

        handler();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView>
            { classes.length == 0 ? (
                <SafeAreaView>
                    <Text>You have not been joined to classes yet</Text>
                </SafeAreaView>
            ) : (
                classes.map(curr => 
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