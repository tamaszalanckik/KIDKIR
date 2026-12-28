import { getClasses } from "@/api/classHandler";
import Class from "@/interfaces/class";
import Toast from "@/interfaces/toast";
import { styles } from "@/styles/global";
import { classesStyles } from "@/styles/classesStyles";
import { showToast } from "@/utils/toast";
import { useEffect, useState } from "react"
import { ScrollView, Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function Classes() {
    const router = useRouter();

    const [classes, setClasses] = useState<Class[]>([]);

    const handler = async () => {
        const response = await getClasses(setClasses, "attend", router);
        
        response.map((curr: Toast, index: number) => showToast(curr, index));
    }

    const onPress = (className: string, teacherName: string) => {
        router.push({
            pathname: "/classView",
            params: {
                className,
                teacherName
            }
        });
    }

    useEffect(() => {
        handler();
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ ...styles.container, ...classesStyles.container }} >
                <SafeAreaView style={{ ...styles.panel, ...classesStyles.panel }}>
                    <ScrollView style={{ paddingRight: 20 }} >
                    { !classes || classes.length === 0 ? (
                        <SafeAreaView>
                            <Text style={styles.text} >You have not been joined to classes yet</Text>
                        </SafeAreaView>
                    ) : (
                        classes.map(curr => 
                            <SafeAreaView onClick={() => onPress(curr.className, curr.teacherName)} style={classesStyles.class} key={curr.className + curr.teacherName} >
                                <Text style={styles.title} >{curr.className}</Text>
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