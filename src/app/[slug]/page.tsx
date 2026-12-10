import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { createComponents } from "@/components/mdx";
import { readContent } from "@/lib/content";
import { ALL_ITEMS, findItem, neighbours } from "@/lib/manifest";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const item = findItem((await params).slug);
  return { title: item?.title ?? "Not found" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = findItem(slug);
  if (!item) notFound();
  const { content } = await compileMDX({
    source: readContent(slug),
    components: createComponents(),
    options: { mdxOptions: { remarkPlugins: [remarkGfm] } },
  });
  const { previous, next } = neighbours(slug);
  return (
    <article>
      <h1>{item.title}</h1>
      {content}
      <nav className="pager" aria-label="Previous and next page">
        {previous ? (
          <Link href={`/${previous.slug}/`} rel="prev">
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/${next.slug}/`} rel="next">
            {next.title} →
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
