import { getClasses } from "@/api/classHandler";
import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import { styles } from "@/styles/global";
import { classesStyles } from "@/styles/classesStyles";
import { showToast } from "@/utils/toast";
import { useEffect, useState } from "react"
import { ScrollView, Text } from "react-native";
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
            <SafeAreaView style={{ ...styles.container, ...classesStyles.container }} >
                <SafeAreaView style={{ ...styles.panel, ...classesStyles.panel }}>
                    <ScrollView style={{ paddingRight: 20 }} >
                    { classes.length == 0 ? (
                        <SafeAreaView>
                            <Text style={styles.text} >You have not been joined to classes yet</Text>
                        </SafeAreaView>
                    ) : (
                        classes.map(curr => 
                            <SafeAreaView style={classesStyles.class} key={curr.name + curr.teacherName} >
                                <Text style={styles.title} >{curr.name}</Text>
                                <Text style={styles.text} >{curr.teacherName}</Text>
                            </SafeAreaView>
                        )
                    )}
                    </ScrollView>
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}