import { ComponentProps } from "react";
import Register from "./Register";

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  // app router params stay URL-encoded; pages router passed them decoded
  const token = decodeURIComponent((await params).token);
  let props = {} as ComponentProps<typeof Register>;
  try {
    const wedding = await (
      await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/company/findWedding`, {
        method: "POST",
        body: JSON.stringify({ id: token }),
        headers: {
          "Content-Type": "application/json",
        },
      })
    ).json();
    props = { wedding };
  } catch (e) {}
  return <Register {...props} />;
}
