import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { fallbackData } from '../data/fallbackData';

export function useResumeData() {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setData(fallbackData);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [
        profileRes,
        pillarsRes,
        educationRes,
        experiencesRes,
        projectsRes,
        skillsRes,
      ] = await Promise.all([
        supabase.from('site_profile').select('*').eq('id', 1).maybeSingle(),
        supabase.from('about_pillars').select('*').order('sort_order', { ascending: true }),
        supabase.from('education').select('*').order('sort_order', { ascending: true }),
        supabase.from('experiences').select('*').order('sort_order', { ascending: true }),
        supabase.from('projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('skill_groups').select('*').order('sort_order', { ascending: true }),
      ]);

      setData({
        profile: profileRes.data || fallbackData.profile,
        pillars:
          pillarsRes.data && pillarsRes.data.length > 0
            ? pillarsRes.data
            : fallbackData.pillars,
        education:
          educationRes.data && educationRes.data.length > 0
            ? educationRes.data
            : fallbackData.education,
        experiences:
          experiencesRes.data && experiencesRes.data.length > 0
            ? experiencesRes.data
            : fallbackData.experiences,
        projects:
          projectsRes.data && projectsRes.data.length > 0
            ? projectsRes.data
            : fallbackData.projects,
        skillGroups:
          skillsRes.data && skillsRes.data.length > 0
            ? skillsRes.data
            : fallbackData.skillGroups,
      });
    } catch (err) {
      setError(err.message || 'Failed to load resume data');
      setData(fallbackData);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { data, loading, error, refetch: fetchAll };
}
