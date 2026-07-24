// import { SizeCheckbox } from '@/features/products/components/atoms/SizeSquare';
import { Size } from '@/generated/prisma/enums';
import { SizeCheckbox } from '../../atoms/SizeCheckbox';

export default function Sizing() {
  return (
    <div className="flex gap-3.5">
      {Object.keys(Size).map((size) => (
        <SizeCheckbox key={size} size={size} />
      ))}
    </div>
  );
}
