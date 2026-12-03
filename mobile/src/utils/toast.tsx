import Toast from "react-native-toast-message";
import ToastOption from "../interfaces/toast";

export function showToast(toast: ToastOption, index: number): void {
    const timer = 3000;
    setTimeout(() => {
        Toast.show({
            type: toast.type,
            text1: toast.message,
            text2: toast.detail,
            visibilityTime: timer - 100,
        });
    }, timer * index);
}