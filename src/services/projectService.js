import { supabase } from '../lib/supabase';
import { projectsData as localProjects } from '../data/projectsData';

export const fetchProjects = async () => {
  if (!supabase) {
    return localProjects;
  }

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      console.warn('Falling back to local project data due to fetch error or empty table:', error?.message);
      return localProjects;
    }

    // Map database columns to component props if needed
    return data.map(p => ({
      id: p.slug || p.id,
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      description: p.description,
      tags: p.tags || [],
      year: p.year,
      previewGradient: p.preview_gradient || 'from-violet-900/40 via-purple-900/20 to-indigo-900/40',
      link: p.project_url || '#',
      featured: p.featured
    }));
  } catch (err) {
    console.error('Exception fetching projects from Supabase:', err);
    return localProjects;
  }
};