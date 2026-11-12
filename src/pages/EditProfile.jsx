import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BasicsForm from '@/components/edit/BasicsForm';
import SkillsEditor from '@/components/edit/SkillsEditor';
import GithubSyncCard from '@/components/edit/GithubSyncCard';
import RecordListEditor from '@/components/edit/RecordListEditor';
import { useToast } from '@/components/ui/use-toast';
import {
  decorateProfile,
  getMyExperience,
  getMyProfile,
  getMyProjects,
} from '@/lib/profileStore';

const SKILL_GROUPS = [
  { key: 'design_skills', label: 'Design & direction', hint: 'UX/UI, art direction' },
  { key: 'engineering_skills', label: 'Tools & build', hint: 'Figma, code, motion' },
  { key: 'foundations', label: 'CS foundations', hint: 'Theory' },
];

const EXPERIENCE_FIELDS = [
  { key: 'role', label: 'Role', placeholder: 'Senior design engineer' },
  { key: 'company', label: 'Company' },
  { key: 'period', label: 'Period', placeholder: '2022 — Present' },
  { key: 'location', label: 'Location' },
  { key: 'description', label: 'What you did', type: 'textarea', span: 2 },
];

const PROJECT_FIELDS = [
  { key: 'title', label: 'Project name' },
  {
    key: 'category',
    label: 'Section',
    type: 'select',
    options: [
      { value: 'illustration', label: 'Illustration' },
      { value: 'ui_ux', label: 'UI/UX' },
      { value: 'design', label: 'Design' },
    ],
  },
  { key: 'year', label: 'Year', placeholder: '2025' },
  { key: 'url', label: 'Link' },
  { key: 'image', label: 'Image URL', placeholder: 'https://…' },
  { key: 'tags', label: 'Tags (comma separated)', type: 'tags', placeholder: 'React, Design systems' },
  { key: 'description', label: 'Description', type: 'textarea', span: 2 },
];

const EMPTY_EXPERIENCE = { role: '', company: '', period: '', location: '', description: '' };
const EMPTY_PROJECT = { title: '', category: 'design', year: '', url: '', image: '', tags: '', description: '' };

export default function EditProfile() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [profileResult, projectResult, experienceResult] = await Promise.all([
        getMyProfile(),
        getMyProjects(),
        getMyExperience(),
      ]);
      if (!profileResult) {
        navigate('/', { replace: true });
        return;
      }
      setProfile(decorateProfile(profileResult));
      setProjects(projectResult);
      setExperiences(experienceResult);
      setLoading(false);
    }
    load();
  }, [navigate]);

  async function updateProfile(patch) {
    const saved = await base44.entities.Profile.update(profile.id, patch);
    setProfile(decorateProfile(saved));
    toast({ title: 'Profile saved' });
  }

  async function saveSkills(key, items) {
    const saved = await base44.entities.Profile.update(profile.id, { [key]: items });
    setProfile(decorateProfile(saved));
  }

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-5 py-24">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Loading editor
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            View profile
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            Edit profile
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8">
        <Tabs defaultValue="basics">
          <TabsList className="grid w-full grid-cols-4 bg-card">
            <TabsTrigger value="basics" className="font-mono text-[10px] uppercase tracking-[0.12em]">
              Basics
            </TabsTrigger>
            <TabsTrigger value="skills" className="font-mono text-[10px] uppercase tracking-[0.12em]">
              Skills
            </TabsTrigger>
            <TabsTrigger value="experience" className="font-mono text-[10px] uppercase tracking-[0.12em]">
              Experience
            </TabsTrigger>
            <TabsTrigger value="projects" className="font-mono text-[10px] uppercase tracking-[0.12em]">
              Projects
            </TabsTrigger>
          </TabsList>

          <TabsContent value="basics" className="mt-8 flex flex-col gap-6">
            <BasicsForm profile={profile} onSaved={(saved) => {
              setProfile(decorateProfile(saved));
              toast({ title: 'Profile saved' });
            }} />
            <GithubSyncCard
              profile={profile}
              onSynced={async (imported) => {
                await updateProfile({
                  ...imported,
                  github_synced_at: new Date().toISOString(),
                });
              }}
            />
          </TabsContent>

          <TabsContent value="skills" className="mt-8 flex flex-col gap-8">
            {SKILL_GROUPS.map((group) => (
              <SkillsEditor
                key={group.key}
                label={group.label}
                hint={group.hint}
                items={profile[group.key] || []}
                onSave={(items) => saveSkills(group.key, items)}
              />
            ))}
          </TabsContent>

          <TabsContent value="experience" className="mt-8">
            <RecordListEditor
              entityName="Experience"
              fields={EXPERIENCE_FIELDS}
              items={experiences}
              onChange={setExperiences}
              addLabel="Add a role"
              blank={EMPTY_EXPERIENCE}
            />
          </TabsContent>

          <TabsContent value="projects" className="mt-8">
            <RecordListEditor
              entityName="Project"
              fields={PROJECT_FIELDS}
              items={projects}
              onChange={setProjects}
              addLabel="Add a project"
              blank={EMPTY_PROJECT}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}