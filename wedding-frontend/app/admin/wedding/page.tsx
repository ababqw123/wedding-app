import { ComponentProps } from "react";
import Wedding from "./Wedding";

export const dynamic = "force-dynamic";

export default async function Page() {
  let props = {} as ComponentProps<typeof Wedding>;
  try {
    const company = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/getAllCompany`)).json();
    const wedding = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/findAllWedding`)).json();
    const weddingId = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/findAllWeddingId`)).json();
    props = { company, wedding, weddingId };
  } catch (e) {}
  return <Wedding {...props} />;
}
