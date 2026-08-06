import provinces from '@/shared/consts/provinces.json';
import { AddressSchemaType } from '@/shared/schemas/address.schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

export default function SelectProvince({
  value,
  onChange,
}: {
  value: AddressSchemaType['province'] | null;
  onChange: (value: AddressSchemaType['province']) => void;
}) {
  return (
      <Select
        onValueChange={(e) => {
          const provinceObj = provinces.filter(
            (province) => province.id === Number(e),
          )[0];
          console.log(provinceObj);
          onChange(provinceObj);
        }}
        value={value?.id.toString() ?? ''}
      >
        <SelectTrigger>
          <SelectValue placeholder="استان خودرا انتخاب کنید" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {provinces
              .sort((a, b) => a.name.localeCompare(b.name, 'fa'))
              .map((province) => (
                <SelectItem key={province.id} value={province.id.toString()}>
                  {province.name}
                </SelectItem>
              ))}
          </SelectGroup>
        </SelectContent>
      </Select>
  );
}
