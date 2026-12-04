import { ComponentProps } from "react";
import EditWedding from "./EditWedding";

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  // app router params stay URL-encoded; pages router passed them decoded
  const token = decodeURIComponent((await params).token);
  let props = {} as ComponentProps<typeof EditWedding>;
  try {
    const company = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/getAllCompany`)).json();
    const wedding = await (
      await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/findWedding`, {
        method: "POST",
        body: JSON.stringify({ id: token }),
        headers: {
          "Content-Type": "application/json",
        },
      })
    ).json();
    props = { wedding, company };
  } catch (e) {}
  return <EditWedding {...props} />;
}
