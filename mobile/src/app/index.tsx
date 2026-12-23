import { auth } from "@/hooks/useAuth";
import { Redirect } from "expo-router";

export default function Index() {
  return (
    <>
      { !auth.session ? (
        <Redirect href={"/classes"} />
      ) : (
        <Redirect href={"/login"} />
      )}
    </>
  )
}