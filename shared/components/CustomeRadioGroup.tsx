// import { useState } from "react";

// export default function CustomeRadioGroup({customeTag}:{customeTag:React.FC}) {
//     const [selectTag, setSelectTag] = useState()
//     const Tag = customeTag;
//     return (
//         <div>

//         </div>
//     );
// }

"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label"; // یا تگ ساده label

interface Color {
  id: string;
  hex: string;
  name: string;
}

export default function CustomColorSelector({ colors }: { colors: Color[] }) {
  // 🌟 استیت مشترک برای ذخیره ID رنگ انتخاب شده
  const [selectedColorId, setSelectedColorId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    // اگر دوباره روی همان رنگ کلیک کرد، غیرفعال شود؛ در غیر این صورت رنگ جدید انتخاب شود
    setSelectedColorId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="flex flex-wrap gap-3">
      {colors.map(({ hex, name, id }) => {
        // 💡 چک کردن اینکه آیا این آیتم خاص در حال حاضر انتخاب شده است یا خیر
        const isChecked = selectedColorId === id;

        return (
          <div key={id} className="flex items-center gap-2">
            {/* کامپوننت چک‌باکس کاستوم شما */}
            <CustomCheckbox
              id={id}
              checked={isChecked}
              onChange={() => handleSelect(id)}
              hex={hex}
            />
            
            <Label htmlFor={id} className="cursor-pointer text-sm font-medium">
              {name}
            </Label>
          </div>
        );
      })}
    </div>
  );
}