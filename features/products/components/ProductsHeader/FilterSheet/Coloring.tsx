'use client';

import { Color } from '@/generated/prisma/client';
import { useState } from 'react';
import ColorSquare from '../../atoms/ColorSquare';

export default function Coloring({ colors }: { colors: Color[] }) {
  const [colorId, setColorId] = useState<string | null>(null);
  return (
    <div className="grid grid-cols-8 gap-y-2.5 w-full">
      {colors.map(({ hex, id }) => {
        const isColorSelected = id === colorId;
        return (
          <ColorSquare
            hex={hex}
            key={hex}
            checked={isColorSelected}
            onClick={() => setColorId(id)}
          />
        );
      })}
    </div>
  );
}

// 'use client';

// import { Button } from '@/shared/components/ui/button';
// import { ProductWithRelations } from '@/shared/types/db';
// import ColorSquare from '../atoms/ColorSquare';
// import { SizeSquare } from '../atoms/SizeSquare';
// import { cn } from '@/lib/utils';

// export default function VariantSelector({
//   variants,
//   onChange,
//   selectedVariantId,
// }: {
//   variants: ProductWithRelations['variants'];
//   onChange: (id: string) => void;
//   selectedVariantId: string;
// }) {
//   return (
//     <div className="space-y-1.5">
//       <div className="grid grid-cols-3 gap-2">
//         {variants.map(({ size, id, color: { hex } }) => {
//           const checked = selectedVariantId === id;
//           return (
//             <Button
//               variant="outline"
//               size="icon"
//               type="button"
//               onClick={() => onChange(id)}
//               key={id}
//               className={cn(
//                 'flex items-center gap-2 z-10',
//                 checked && 'border-3 bg-success-shade-1/10',
//               )}
//             >
//               <ColorSquare hex={hex} checked={checked} />
//               <SizeSquare size={size} checked={checked} />
//             </Button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
