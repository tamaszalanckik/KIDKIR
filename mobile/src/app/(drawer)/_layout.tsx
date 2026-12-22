import { Drawer } from "expo-router/drawer";

export default function DrawerLayout(){
    return (
        <Drawer >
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
    )
}