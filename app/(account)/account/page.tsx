import LogoutBtn from '@/features/account/components/LogoutBtn';
import UserBox from '@/features/account/components/UserBox';
import { accountTabs } from '@/features/account/consts';
import { Button } from '@/shared/components/ui/button';
import { Card } from '@/shared/components/ui/card';
import { Separator } from '@/shared/components/ui/separator';
import Link from 'next/link';
import React from 'react';

export default function AccountPage() {
  return (
    <div className="space-y-4 h-full">
      <UserBox />
      <Card className="py-2 px-4 gap-2">
        {accountTabs.map(({ href, title, icon: Icon, id }) => (
          <React.Fragment key={id}>
            <Link href={href}>
              <Button
                variant="link"
                className="text-neutral-11 pr-4 space-x-2 text-sm"
                size="icon"
              >
                <Icon className='text-neutral-9 size-5'/>
                <span>{title}</span>
              </Button>
            </Link>
            <Separator />
          </React.Fragment>
        ))}
        <LogoutBtn />
      </Card>
    </div>
  );
}
