import { Drawer } from "expo-router/drawer";
import Toast from "react-native-toast-message";

export default function DrawerLayout(){
    return (
        <>
            <Drawer>
                <Drawer.Screen 
                    name="signOut"
                    options={{
                        drawerLabel: "Sign out",
                        title: "Sign out"
                    }}
                />
                <Drawer.Screen 
                    name="(class)"
                    options={{
                        drawerLabel: "Home",
                        title: "Home"
                    }}
                />
                <Drawer.Screen 
                    name="userDetails"
                    options={{
                        drawerLabel: "My data",
                        title: "My data"
                    }}
                />
            </Drawer>
            <Toast />
        </>
    )
}