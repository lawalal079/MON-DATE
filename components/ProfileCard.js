import Image from 'next/image';
import Badge from './Badge';

export default function ProfileCard({ profile, onLike, onPass, onSuperLike }) {
  if (!profile) return null;
  return (
    <div className="card p-4 max-w-md mx-auto">
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 overflow-hidden rounded-full bg-gray-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.avatar || '/default-avatar.svg'} alt={profile.name} className="object-cover w-full h-full" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{profile.name} <span className="text-gray-500 text-base">· {profile.age}</span></h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">{profile.bio}</p>
          <div className="mt-2 flex gap-2 flex-wrap">
            {(profile.interests || []).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <button className="btn-secondary" onClick={onPass}>Pass</button>
        <button className="btn" onClick={onLike}>Like</button>
        <button className="btn-accent" onClick={onSuperLike}>Super-like</button>
      </div>
    </div>
  );
}
