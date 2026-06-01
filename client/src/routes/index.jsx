import { createFileRoute } from "@tanstack/react-router";
import UsersPage from "../pages/UsersPage";

export const Route = createFileRoute("/")({
  component: UsersPage,
  head: () => ({ meta: [{ title: "Users - UserAdmin" }] }),
});
