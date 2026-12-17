import { redirect } from "next/navigation";

export default async function LegacySlugRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const raw = Number.parseInt((await params).slug, 10);
  const n = Number.isFinite(raw) && raw > 0 ? raw : 1;
  redirect(`/t/identity-${n}`);
}
