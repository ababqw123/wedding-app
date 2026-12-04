import { ComponentProps } from "react";
import Hall from "./Hall";

export const dynamic = "force-dynamic";

export default async function Page() {
  let props = {} as ComponentProps<typeof Hall>;
  try {
    const company = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/getAllCompany`)).json();
    props = { company };
  } catch (e) {}
  return <Hall {...props} />;
}
