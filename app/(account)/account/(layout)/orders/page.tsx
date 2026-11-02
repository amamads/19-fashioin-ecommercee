import { BodyXs } from '@/shared/components/atoms/Typography';
import {
  Select,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import Image from 'next/image';

export default function Orders() {
  return (
    <div className="col-flex justify-between">
      {/* <LabeledInput floatingLabel="مرتب سازی بر اساس" /> */}

      <Select>
        <SelectTrigger className='w-full'>
          <SelectValue placeholder="نوع سفارش" />
        </SelectTrigger>
      </Select>
      <div className='col-flex items-center flex-1'>
        <div>
          <Image
            width={128}
            height={116}
            src="/no-item.png"
            alt="هیچ ایتمی وجود ندارد"
          />
        </div>
        <BodyXs className='text-neutral-9'>در حال حاضر هیچ سفارشی ثبت نکرده اید.</BodyXs>
      </div>
    </div>
  );
}
