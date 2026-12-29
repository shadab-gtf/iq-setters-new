"use client";

import EnquiryDialog, { type EnquiryDialogProps } from "@/website/components/common/enquiry/EnquiryDialog";
import { enquiryContent } from "@/website/services/enquiry/data/enquiryData";

/** The dialog with its copy from the enquiry service, split out so both download only when needed. */
export default function LoadedEnquiryDialog(props: Omit<EnquiryDialogProps, "content">) {
  return <EnquiryDialog {...props} content={enquiryContent} />;
}
