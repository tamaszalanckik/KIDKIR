import { getClasses } from "@/api/classHandler";
import { Class } from "@/interfaces/class";
import { useEffect, useState } from "react"

export default function Classes() {
    const [classes, setClasses] = useState<Class[]>([]);

    useEffect(() => {
        getClasses();
    }, []);

    return (
        <>

        </>
    )
}