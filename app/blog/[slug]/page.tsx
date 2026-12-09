import { notFound } from 'next/navigation';
import { blogs } from '@/app/data/blogs';
import MarkdownContent from '../MarkdownContent';
import Image from 'next/image';

type Props = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export function generateMetadata({ params }: Props) {
  const blog = blogs.find((item) => item.slug === params.slug);

  if (!blog) {
    return {
      title: 'Blog Not Found | DemoQuotes',
    };
  }

  return {
    title: `${blog.title} | DemoQuotes`,
    description: blog.description,
    alternates: {
        canonical: `https://www.demoquotes.com.au/blog/${blog.slug}`,
      },
  };
}

export default function BlogPost({ params }: Props) {
  const blog = blogs.find((item) => item.slug === params.slug);

  if (!blog) {
    notFound();
  }


  // Article structured data for Google
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.description,
    image: blog.image
      ? `https://www.demoquotes.com.au/${blog.image}`
      : undefined,
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt,
    author: {
      '@type': 'Organization',
      name: 'DemoQuotes',
      url: 'https://www.demoquotes.com.au',
    },
    publisher: {
      '@type': 'Organization',
      name: 'DemoQuotes',
      url: 'https://www.demoquotes.com.au',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.demoquotes.com.au/blog/${blog.slug}`,
    },
  };

  return (
    <main className="bg-white py-16">
      <article className="mx-auto max-w-4xl px-6">

        {/* Article structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
          }}
        />

        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          {blog.title}
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          {blog.description}
        </p>
        {/* Publication dates */}
        <div className="mt-4 text-sm text-gray-500">
          <span>
            Published: {' '}
            <time dateTime={blog.updatedAt}>
              {new Date(blog.updatedAt).toLocaleDateString('en-AU')}
            </time>
          </span>
        </div>

        {/* Featured Image */}
        {blog.image && (
          <div className="mt-8 overflow-hidden rounded-2xl">
            <Image
              src={blog.image}
              alt={blog.title}
              width={1200}
              height={630}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        )}


        {/* Featured Image */} 
        {blog.image && (
          <div className="mt-8 overflow-hidden rounded-2xl">
            <Image
              src={blog.image}
              alt={blog.title}
              width={1200}
              height={630}
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        )}

        <div className="mt-10 border-t border-gray-200 pt-8">
          <MarkdownContent content={blog.content} />
          <div className="mt-10">
              <a
                href="/get-a-quote"
                className="inline-block rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-700"
              >
                Get a Quote
              </a>
            </div>
        </div>
  
        <div className="mt-12">
          <a
            href="/blog"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Back to Blog
          </a>
        </div>

      </article>
    </main>
  );
}