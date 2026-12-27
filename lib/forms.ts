import type { Field } from "@/components/PreviewForm";

/** The three forms on the site. They are not connected to the trading app yet. */
export const openAccountFields: Field[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "account", label: "Account", type: "select", options: ["Demo, free", "Standard, from $50", "Raw, from $500"] },
];
export const logInFields: Field[] = [{ name: "email", label: "Email", type: "email", autoComplete: "email" }];
export const contactFields: Field[] = [
  { name: "name", label: "Your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "topic", label: "What is it about?", type: "select", options: ["Opening an account", "Deposits and withdrawals", "The platform", "Something else"] },
  { name: "message", label: "Message", type: "textarea" },
];
export const formDone = {
  open: "The next step will be the ID check in the trading app.",
  logIn: "The trading app will ask for the password on its own secure page.",
  contact: "Messages will reach the support team once the form is connected.",
};
