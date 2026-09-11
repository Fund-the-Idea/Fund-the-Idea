'use client';

import React, { useState } from 'react';
import { Project, Partner, IdeaSubmission } from '@/types';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

interface AdminPortalClientProps {
  initialSession: { email: string } | null;
  initialProjects: Project[];
  initialPartners: Partner[];
  initialIdeas: IdeaSubmission[];
}

export const AdminPortalClient: React.FC<AdminPortalClientProps> = ({
  initialSession,
  initialProjects,
  initialPartners,
  initialIdeas,
}) => {
  const [session, setSession] = useState<{ email: string } | null>(initialSession);

  if (!session) {
    return (
      <AdminLogin
        onSuccess={(email) => {
          setSession({ email });
        }}
      />
    );
  }

  return (
    <AdminDashboard
      initialProjects={initialProjects}
      initialPartners={initialPartners}
      initialIdeas={initialIdeas}
      adminEmail={session.email}
      onLogout={() => {
        setSession(null);
      }}
    />
  );
};
