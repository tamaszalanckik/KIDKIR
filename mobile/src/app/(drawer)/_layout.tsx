import { currClass } from "@/hooks/useClass";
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
                { currClass.className !== "" && currClass.teacherName !== "" ? (
                    <Drawer.Screen 
                        name="(currclass)"
                        options={{
                            drawerLabel: "Lastly opened class",
                            title: "Lastly opened class"
                        }}
                    />
                ) : (
                    <></>
                )}
            </Drawer>
            <Toast />
        </>
    )
}