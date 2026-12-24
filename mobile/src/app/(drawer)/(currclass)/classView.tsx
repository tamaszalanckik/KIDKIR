import { currClass } from "@/hooks/useClass";
import { classesStyles } from "@/styles/classesStyles";
import { styles } from "@/styles/global";
import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function ClassView(){
    const { className, teacherName } = useLocalSearchParams();

    if (className === "" || teacherName === "") return;

    currClass.className = className as string;
    currClass.teacherName = teacherName as string;

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ ...styles.container, ...classesStyles.container }} >
                <SafeAreaView style={{ ...styles.panel, ...classesStyles.panel }}>
                    <Text>{currClass.className}</Text>
                    <Text>{currClass.teacherName}</Text>
                </SafeAreaView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}