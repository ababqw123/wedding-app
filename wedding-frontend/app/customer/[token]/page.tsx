import { ComponentProps } from "react";
import Customer from "./Customer";

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  // app router params stay URL-encoded; pages router passed them decoded
  const token = decodeURIComponent((await params).token);
  let props = {} as ComponentProps<typeof Customer>;
  try {
    const weddingData = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/congratulatoryMoney/${encodeURIComponent(token)}`)).json();
    props = { weddingData };
  } catch (e) {}
  return <Customer {...props} />;
}
