import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Loader, Clock, ChevronRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const R2_BASE = 'https://pub-ffd0eb07a99540ac95c35c521dd8f7ae.r2.dev';

const cleanImageUrl = (url: string | null | undefined): string => {
  if (!url || typeof url !== 'string') return '/placeholder.jpg';
  if (url.startsWith(R2_BASE) || url.includes('unsplash.com')) return url;
  if (url.startsWith('/')) return url;
  if (/^https?:\/\//i.test(url)) return url;
  const fileName = url.split('/').pop();
  return fileName ? `${R2_BASE}/${fileName}` : '/placeholder.jpg';
};

// Supabase created_at should be a timestamp/timestamptz column.
// Do not display 1/1/1970 when a record contains a zero/invalid timestamp.
const formatBlogDate = (value: unknown): string => {
  if (!value) return 'Date unavailable';
  const date = new Date(value as string | number | Date);
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() <= 1970) {
    return 'Date unavailable';
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata'
  }).format(date);
};

const Blog: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchPosts = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false });

      if (!isMounted) return;
      if (error) {
        console.error('Unable to load blogs:', error);
        setErrorMessage('Unable to load blogs right now. Please try again later.');
      } else {
        setPosts((data || []).map((post: any) => ({
          ...post,
          image_url: cleanImageUrl(post.image_url)
        })));
      }
      setLoading(false);
    };

    fetchPosts();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <Helmet>
        <title>Fastener Blog | Durable Fastener India</title>
        <meta name="description" content="Read expert blogs on screws, fasteners, manufacturing, and industrial insights from Durable Fastener Pvt Ltd." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://durablefastener.com/blog" />
      </Helmet>

      <header className="pt-32 pb-16 text-center px-4">
        <h1 className="text-4xl font-bold">Durable Fastener Blog</h1>
        <p className="text-gray-500 mt-3">Industrial insights, fastener knowledge &amp; manufacturing guides</p>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-20">
        {loading && <div className="flex justify-center py-20"><Loader className="animate-spin" /></div>}

        {!loading && errorMessage && <p role="alert" className="text-center text-red-600 py-12">{errorMessage}</p>}

        {!loading && !errorMessage && posts.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-xl font-bold">Fastener Industry Blogs</h2>
            <p className="text-gray-500 mt-2">Articles about screws, fasteners, and manufacturing processes.</p>
          </div>
        )}

        {!loading && !errorMessage && posts.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col">
                <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                  <img
                    src={post.image_url}
                    alt={post.title || 'Durable Fastener blog image'}
                    className="w-full h-48 object-cover rounded"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = '/placeholder.jpg'; }}
                  />
                </Link>

                <div className="mt-3 text-sm text-gray-400 flex flex-wrap gap-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {formatBlogDate(post.created_at)}
                  </span>
                  <span className="flex items-center gap-1"><Clock size={12} /> 5 min read</span>
                </div>

                <h2 className="text-lg font-bold mt-2">
                  <Link to={`/blog/${post.slug}`} className="hover:text-blue-600">{post.title}</Link>
                </h2>

                {post.excerpt && <p className="text-gray-500 text-sm mt-2">{post.excerpt}</p>}

                <Link to={`/blog/${post.slug}`} className="text-blue-600 mt-3 inline-flex items-center gap-1">
                  Read More <ChevronRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Blog;
