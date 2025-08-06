

import BlogDetailsPage from "@/features/blogs/details"
import ProductDetails from "@/features/products/details"

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <BlogDetailsPage slug={slug} />
}