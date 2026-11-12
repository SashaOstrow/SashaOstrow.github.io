import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import ProfileNav from '@/components/profile/ProfileNav';
import ProfileHero from '@/components/profile/ProfileHero';
import StatsStrip from '@/components/profile/StatsStrip';
import SkillsSection from '@/components/profile/SkillsSection';
import ExperienceSection from '@/components/profile/ExperienceSection';
import ProjectsSection from '@/components/profile/ProjectsSection';
import GithubReposSection from '@/components/profile/GithubReposSection';
import ContactSection from '@/components/profile/ContactSection';
import StartProfile from '@/components/profile/StartProfile';
import {
  buildStats,
  decorateProfile,
  fetchGithub,
  getMyExperience,
  getMyProfile,
  getMyProjects,
} from '@/lib/profileStore';

export default function Profile() {
  const navigate = useNavigate();
  const [me, setMe] = useState(null);
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [repos, setRepos] = useState([]);
  const [reposLoading, setReposLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      const [meResult, profileResult, projectResult, experienceResult] = await Promise.all([
        base44.auth.me().catch(() => null),
        getMyProfile(),
        getMyProjects(),
        getMyExperience(),
      ]);
      if (!active) return;

      setMe(meResult);
      setProjects(projectResult);
      setExperiences(experienceResult);
      setProfile(profileResult ? decorateProfile(profileResult) : null);
      setLoading(false);

      if (profileResult?.github_username) {
        setReposLoading(true);
        try {
          const data = await fetchGithub(profileResult.github_username);
          if (active) setRepos(data?.repos || []);
        } catch {
          if (active) setRepos([]);
        } finally {
          if (active) setReposLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <ProfileNav name="" />
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-5 py-24 sm:px-8">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Loading profile
          </span>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <ProfileNav name="" />
        <StartProfile me={me} onCreated={(created) => navigate('/edit-profile', { state: { fresh: true } })} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ProfileNav name={profile.display_name} />
      <ProfileHero profile={profile} />
      <StatsStrip stats={buildStats(profile, projects.length)} />
      <SkillsSection profile={profile} />
      <ExperienceSection items={experiences} />
      <ProjectsSection projects={projects} />
      <GithubReposSection username={profile.github_username} repos={repos} loading={reposLoading} />
      <ContactSection profile={profile} />
    </div>
  );
}