import { createFileRoute } from "@tanstack/react-router";
import EditUserPage from "../pages/EditUserPage";

export const Route = createFileRoute("/edit/$id")({
  component: EditUserPage,
  head: () => ({ meta: [{ title: "Edit User - UserAdmin" }] }),
});
