"use client";

import { Color } from "@/generated/prisma/client";
import { BodyXs } from "@/shared/components/atoms/Typography";
import ColorCheckbox from "../../atoms/ColorCheckbox";

export default function ColorsRadioGroup({
  colors,
  onCheckedChange,
  checkedId,
}: {
  colors: Color[];
  onCheckedChange: (id: string) => void;
  checkedId: string;
}) {
  // const [selectedColorId, setSelectedColorId] = useState<string | null>(null);

  // const handleSelect = (id: string) => {
  //   setSelectedColorId((prevId) => (prevId === id ? null : id));
  // };

  return (
    <div className="space-y-1.5">
      <BodyXs>رنگ بندی:</BodyXs>
      <div className="flex flex-wrap gap-3">
        {colors.map(({ hex, id }) => {
          const checked = checkedId === id;

          return (
            <ColorCheckbox
              key={id}
              hex={hex}
              onCheckedChange={() => onCheckedChange(id)}
              checked={checked}
            />
          );
        })}
      </div>
    </div>
  );
}
// "use client";

// import { Color } from "@/generated/prisma/client";
// import { useState } from "react";
// import ColorCheckbox from "../../atoms/ColorCheckbox";
// import { BodyXs } from "@/shared/components/atoms/Typography";

// export default function ColorsRadioGroup({ colors }: { colors: Color[] }) {

//   const [selectedColorId, setSelectedColorId] = useState<string | null>(null);

//   const handleSelect = (id: string) => {
//     setSelectedColorId((prevId) => (prevId === id ? null : id));
//   };

//   return (
//     <div className="space-y-1.5">
//       <BodyXs>رنگ بندی:</BodyXs>
//       <div className="flex flex-wrap gap-3">
//         {colors.map(({ hex, id }) => {
//           const checked = selectedColorId === id;

//           return (
//               <ColorCheckbox
//                 key={id}
//                 hex={hex}
//                 onCheckedChange={() => handleSelect(id)}
//                 checked={checked}
//               />
//           );
//         })}
//       </div>
//     </div>
//   );
// }
