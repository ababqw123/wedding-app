import { ComponentProps } from "react";
import Invitation from "./Invitation";

type Props = ComponentProps<typeof Invitation>;

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  // app router params stay URL-encoded; pages router passed them decoded
  const token = decodeURIComponent((await params).token);
  let props = {} as Props;
  try {
    const company: Array<NonNullable<Props["company"]>> = await (await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/getAllCompany`)).json();
    const wedding: NonNullable<Props["wedding"]> = await (
      await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/findWedding`, {
        method: "POST",
        body: JSON.stringify({ id: token }),
        headers: {
          "Content-Type": "application/json",
        },
      })
    ).json();
    const filterCompany = company.find((it) => it._id === wedding.company);
    props = { wedding, company: filterCompany || ([] as unknown as Props["company"]) };
  } catch (e) {
    console.log(e);
  }
  return <Invitation {...props} />;
}
