import Link from 'next/link';
import { H1, H2 } from './atoms/Typography';
import { Button } from './ui/button';
import paths from '../paths';

export default function AuthRequired() {
  return (
    <div className='w-full pt-20 flex-center flex-col gap-5'>
      <H1>ابتدا وارد شوید</H1>
      <Link href={paths.auth.index}>
        <Button size='lg'>ورود</Button>
      </Link>
    </div>
  );
}
