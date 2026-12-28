import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/admin/layout/PageHeader";
import { Profile } from "@/components/admin/profile/Profile";
import { ProfileSkeleton } from "@/components/admin/profile/ProfileSkeleton";
import { PROFILE_PAGE } from "@/content/admin";

export const metadata: Metadata = { title: PROFILE_PAGE.label };

export default function ProfilePage() {
  return (
    <>
      <PageHeader title={PROFILE_PAGE.label} description="Your name, picture and password for this panel." />
      <Suspense fallback={<ProfileSkeleton />}><Profile /></Suspense>
    </>
  );
}
