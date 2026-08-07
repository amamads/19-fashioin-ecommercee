import getAuth from '../services/auth.service';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export default async function UserAvatar() {
  const { user } = await getAuth();

  if (!user) {
    return (
      <Avatar>
        <AvatarFallback className="">
          ?
        </AvatarFallback>
      </Avatar>
    );
  }

  const getInitials = (name: string) => {
    if (!name) return '??';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <Avatar className='size-14'>
      {user.image && <AvatarImage src={user.image} alt={user.name || 'User avatar'} />}
      <AvatarFallback className="bg-primary/10 text-primary text-xl">
        {getInitials(user.name || '')}
      </AvatarFallback>
    </Avatar>
  );
}