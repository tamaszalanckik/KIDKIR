import { auth } from "@/hooks/useAuth"

const lightPalette = [
    "#FFFFFF",
    "#FFFFFF",
    "#000000",
    "#000000",
    "#9F7E69",
    "#D2BBA0",
    "#F2EFC7",
    "#F7FFE0",
    "#FFEEE2",
]

const darkPalette = [
    "#303030",
    "#FFFFFF",
    "#FFFFFF",
    "#000000",
    "#593D3B",
    "#6F5E53",
    "#C3A995",
    "#AB947E",
    "#8A7968",
]

/**
 * This function returns the current indexed picked themed color
 * 
 * @param index 
 * @returns 
 */

export function colorPicker(index: number): string{
    return auth.theme === "light" ? lightPalette[index] : darkPalette[index];
}