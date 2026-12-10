import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-posts';
import BlogArticleClient from './BlogArticleClient';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}

const seoTitles: Record<string, string> = {
  'como-escolher-fornecedor-pecas-aco-inox-sob-medida': 'Como escolher fornecedor de peças de aço inox sob medida',
  'tubos-centrifugados-ou-tubos-soldados-quando-escolher': 'Tubos centrifugados ou soldados: quando escolher cada um',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return { title: 'Post não encontrado' };
  return {
    title: seoTitles[post.slug] ?? post.titulo,
    description: post.descricao,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: seoTitles[post.slug] ?? post.titulo, description: post.descricao, url: `/blog/${post.slug}`, type: 'article', publishedTime: post.dataPublicacao, images: [{ url: post.imagem, alt: post.imagemAlt }] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) notFound();

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://aceros.com.br' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://aceros.com.br/blog' },
      { '@type': 'ListItem', position: 3, name: post.titulo, item: `https://aceros.com.br/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <BlogArticleClient slug={slug} />
    </>
  );
}
