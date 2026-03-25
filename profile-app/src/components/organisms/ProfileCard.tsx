import Link from "next/link";
import Avatar from "@/components/atoms/Avatar";
import Button from "@/components/atoms/Button";
import InfoItem from "@/components/molecules/InfoItem";
import type { Profile } from "@/lib/types";

// Icons
function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

export default function ProfileCard({ profile }: { profile: Profile }) {
  const location = [profile.city, profile.state, profile.country]
    .filter(Boolean)
    .join(", ");

  const address = [profile.address_line1, profile.address_line2, profile.postal_code]
    .filter(Boolean)
    .join(", ");

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Banner */}
      <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600" />

      <div className="px-6 pb-6">
        {/* Avatar + Edit row */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-16 mb-6">
          <div className="border-4 border-white rounded-full shadow-lg">
            <Avatar url={profile.avatar_url} name={profile.full_name} size={128} />
          </div>

          <div className="sm:ml-auto sm:pb-2">
            <Link href="/profile/edit">
              <Button variant="secondary" className="gap-2">
                <EditIcon />
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Name / username / bio */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">{profile.full_name}</h1>
          {profile.username && (
            <p className="text-gray-500 text-sm">@{profile.username}</p>
          )}
          {profile.bio && (
            <p className="mt-3 text-gray-700 text-sm leading-relaxed">{profile.bio}</p>
          )}
        </div>

        {/* Info items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {profile.phone && (
            <InfoItem icon={<PhoneIcon />} label="Phone" value={profile.phone} />
          )}
          {location && (
            <InfoItem icon={<LocationIcon />} label="Location" value={location} />
          )}
          {address && (
            <InfoItem icon={<HomeIcon />} label="Address" value={address} />
          )}
        </div>
      </div>
    </div>
  );
}
