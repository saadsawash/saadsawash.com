import type { Metadata } from "next";

import { NotFoundSection } from "@/components/NotFoundSection/NotFoundSection";
import { contactEmail } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Branded 404 for any unknown URL. It renders inside the root layout, so the header and footer stay. */
export default function NotFound() {
  return <NotFoundSection email={contactEmail} />;
}
