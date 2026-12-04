import { redirect } from "next/navigation";

export default function BuatRedirectPage() {
  redirect("/petisi?ajukan=1");
}
