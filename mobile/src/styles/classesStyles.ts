import { StyleSheet } from "react-native";
import { colorPicker } from "./theme";

export const classesStyles = StyleSheet.create({
    container: {
        justifyContent: "flex-start",
    },
    panel: {
        marginTop: 20,
        paddingTop: 35,
        width: "90%",
    },
    class: {
        marginTop: 10,
        marginBottom: 10,
        padding: 20,
        backgroundColor: colorPicker(6),
        boxShadow: "2px 2px 3px black",
    },
    buttonContainer: {
        marginTop: 10,
    }
});