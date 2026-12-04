import { ComponentProps } from "react";
import Company from "./Company";

export const dynamic = "force-dynamic";

export default async function Page() {
  let props = {} as ComponentProps<typeof Company>;
  try {
    const company = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/getAllCompany`)).json();
    props = { company };
  } catch (e) {
    console.log(e);
  }
  return <Company {...props} />;
}
