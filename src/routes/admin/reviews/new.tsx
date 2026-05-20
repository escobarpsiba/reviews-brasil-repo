import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { ReviewForm } from "@/components/admin/ReviewForm";
import { getFormOptions } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/reviews/new")({
  head: () => ({ meta: [{ title: "Nova Análise — Admin" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const options = await getFormOptions();
    return { options };
  },
  component: NewReview,
});

function NewReview() {
  const { options } = Route.useLoaderData();
  return (
    <AdminLayout title="Nova Análise">
      <ReviewForm options={options} />
    </AdminLayout>
  );
}
