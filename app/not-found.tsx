import { Button } from "@/components/Button";
import { PageTop } from "@/components/PageTop";

export default function NotFound() {
  return <PageTop title="This page isn't here" text="The link may be old, or the address may have a typing mistake."><Button href="/">Go to the homepage</Button><Button href="/help" kind="quiet">Get help</Button></PageTop>;
}
