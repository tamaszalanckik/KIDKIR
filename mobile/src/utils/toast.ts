import Toast from "react-native-toast-message";
import ToastOption from "../interfaces/toast";

/**
 * This function sets and renders the toast for the user
 * 
 * @param toast current toast
 * @param index current index of toast array
 */

export function showToast(toast: ToastOption, index: number): void{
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