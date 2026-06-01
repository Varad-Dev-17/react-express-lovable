import { createFileRoute } from "@tanstack/react-router";
import AddUserPage from "../pages/AddUserPage";

export const Route = createFileRoute("/add")({
  component: AddUserPage,
  head: () => ({ meta: [{ title: "Add User - UserAdmin" }] }),
});
