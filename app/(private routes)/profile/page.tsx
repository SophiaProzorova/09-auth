import type { Metadata } from "next";
import css from "./Profile.module.css";
import Image from "next/image";
import { getMe } from "@/lib/api/serverApi";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Profile",
  description: "View and manage your profile details.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Profile",
    description: "View and manage your profile details.",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: "Profile",
    description: "View and manage your profile details.",
  },
};

const Profile = async () => {
  const user = await getMe();
  const avatarSrc = user.avatar || "/next.svg";
  return (
    <main className={css.mainContent}>
  <div className={css.profileCard}>
      <div className={css.header}>
	     <h1 className={css.formTitle}>Profile Page</h1>
	     <Link href="/profile/edit" className={css.editProfileButton}>
	       Edit Profile
	     </Link>
	   </div>
     <div className={css.avatarWrapper}>
      <Image
        src={avatarSrc}
        alt="User Avatar"
        width={120}
        height={120}
        className={css.avatar}
      />
    </div>
    <div className={css.profileInfo}>
      <p>
        Username: {user.username}
      </p>
      <p>
        Email: {user.email}
      </p>
    </div>
  </div>
</main>

  )
}

export default Profile;
