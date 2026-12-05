import { StyleSheet } from "react-native";
import { colorPicker } from "./theme";

export const styles = StyleSheet.create({
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
        backgroundColor: colorPicker(5),
    },
    panel: {
        width: "75%",
        paddingRight: 35,
        paddingBottom: 35,
        paddingLeft: 35,
        boxShadow: "3px 3px 5px black",
        borderRadius: "5px",
        backgroundColor: colorPicker(0),
    },
    input: {
        marginTop: 5,
        marginBottom: 5,
        borderColor: "black",
        borderWidth: 1,
        paddingLeft: 5,
        backgroundColor: colorPicker(1),
        color: colorPicker(3),
    },
    text: {
        color: colorPicker(2),
    },
    title: {
        fontSize: 20,
    }
});