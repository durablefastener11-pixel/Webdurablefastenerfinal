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
