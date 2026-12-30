import { validate } from "@/api/validateUser";
import { auth } from "@/hooks/useAuth";
import { Redirect } from "expo-router";

export default function Index() {
  const handler = async () => {
    await validate();
  }

  handler();

  return (
    <>
      { !auth.session ? (
        <Redirect href={"/login"} />
      ) : (
        <Redirect href={"/classes"} />
      )}
    </>
  )
}