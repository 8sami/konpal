import { permanentRedirect } from "next/navigation";

/** The profile moved into Account settings, a dialog over the dashboard. */
export default function Profile() {
  permanentRedirect("/app?settings=profile");
}
