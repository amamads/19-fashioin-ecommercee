import { BodySm, BodyXs } from '@/shared/components/atoms/Typography';
import { Button } from '@/shared/components/ui/button';
import { Card } from '@/shared/components/ui/card';
import UserAvatar from '@/shared/components/UserAvatar';
import getAuth from '@/shared/services/auth.service';
import { Pen } from 'lucide-react';

export default async function UserBox() {
  const { user } = await getAuth();

  if (!user) return <div></div>;

  return (
    <Card className="gap-4 flex-row p-4!">
      <UserAvatar />
      <div className="space-y-1 flex-1">
        <div className="justify-between flex">
          <BodySm>{user.name}</BodySm>
          <Button variant="link" size="none" className="space-x-2">
            <Pen />
            <span>ویرایش</span>
          </Button>
        </div>
        <BodyXs>{user.email}</BodyXs>
      </div>
    </Card>
  );
}
