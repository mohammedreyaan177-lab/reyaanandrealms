import { redirect } from "next/navigation";

export default function LegacyForgeRedirectPage() {
  redirect("/realms/bastion");
}
