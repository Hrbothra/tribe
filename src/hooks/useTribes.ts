import { useState, useEffect } from 'react';
import { tribesData } from '../data/tribesData';
import type { TribeData } from '../data/tribesData';
import matter from 'gray-matter';
import { Buffer } from 'buffer';

// Polyfill for gray-matter in browser
if (typeof window !== 'undefined') {
  (window as any).Buffer = Buffer;
}

export type { TribeData };

export const useTribes = () => {
  const [tribes, setTribes] = useState<TribeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState<string | null>(null);

  useEffect(() => {
    // Simulate async fetch
    const timer = setTimeout(() => {
      setTribes(Object.values(tribesData));
      setLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return { tribes, loading, error };
};

export const useTribeFull = (slug: string | undefined) => {
  const [tribe, setTribe] = useState<TribeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    setLoading(true);
    // Simulate async fetch
    const timer = setTimeout(() => {
      const data = tribesData[slug.toLowerCase()];
      if (data) {
        setTribe(data);
        trackInteraction('page_view', slug, { url: window.location.href });
      } else {
        setError('Tribe not found');
      }
      setLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [slug]);

  return { tribe, loading, error };
};

export const useTribeContent = (slug: string | undefined) => {
  const [content, setContent] = useState<string>('');
  const [metadata, setMetadata] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    
    fetch(`/content/tribes/${slug.toLowerCase()}.md`)
      .then(res => {
        if (!res.ok) throw new Error('Content not found');
        return res.text();
      })
      .then(text => {
        const { data, content } = matter(text);
        setMetadata(data);
        setContent(content);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [slug]);

  return { content, metadata, loading, error };
};

export const usePageContent = (page: string) => {
  const [content, setContent] = useState<string>('');
  const [metadata, setMetadata] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/content/pages/${page}.md`)
      .then(res => {
        if (!res.ok) throw new Error('Page not found');
        return res.text();
      })
      .then(text => {
        const { data, content } = matter(text);
        setMetadata(data);
        setContent(content);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [page]);

  return { content, metadata, loading, error };
};

export const useSimilarTribes = (slug: string | undefined) => {
  const [tribes, setTribes] = useState<TribeData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    setLoading(true);
    // Simulate async fetch
    const timer = setTimeout(() => {
      const all = Object.values(tribesData);
      const current = tribesData[slug.toLowerCase()];
      if (current) {
        const similar = all
          .filter(t => t.slug !== slug && t.region === current.region)
          .slice(0, 3);
        setTribes(similar);
      }
      setLoading(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [slug]);

  return { tribes, loading };
};

export const useSearchTribes = (query: string) => {
  const [tribes, setTribes] = useState<TribeData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query || query.length < 2) {
      setTribes([]);
      return;
    }
    setLoading(true);
    const delayDebounceFn = setTimeout(() => {
      const results = Object.values(tribesData).filter(t => 
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.region.toLowerCase().includes(query.toLowerCase()) ||
        t.tags.toLowerCase().includes(query.toLowerCase()) ||
        t.short_description.toLowerCase().includes(query.toLowerCase())
      );
      setTribes(results);
      setLoading(false);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return { tribes, loading };
};

export const useVisitedTribes = () => {
  const [visitedSlugs, setVisitedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const visited = JSON.parse(localStorage.getItem('visitedTribes') || '[]');
    setVisitedSlugs(visited);
  }, []);

  const markVisited = (slug: string) => {
    const visited = JSON.parse(localStorage.getItem('visitedTribes') || '[]');
    if (!visited.includes(slug)) {
      const newVisited = [slug, ...visited].slice(0, 10);
      localStorage.setItem('visitedTribes', JSON.stringify(newVisited));
      setVisitedSlugs(newVisited);
    }
  };

  const getMilestones = () => {
    const count = visitedSlugs.length;
    if (count >= 6) return 'Master Explorer';
    if (count >= 3) return 'Cultural Seeker';
    if (count >= 1) return 'Novice Traveler';
    return 'Untouched Path';
  };

  return { visitedSlugs, markVisited, milestones: getMilestones() };
};

export const trackInteraction = (action_type: string, tribe_slug: string | null = null, details: any = {}) => {
  console.log('Tracking Interaction (Mock):', { action_type, tribe_slug, details });
};
