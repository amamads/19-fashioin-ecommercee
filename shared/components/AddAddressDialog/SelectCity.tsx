import cities from '@/shared/consts/cities.json';
import { AddressSchemaType } from '@/shared/schemas/address.schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

export default function SelectCity({
  value,
  onChange,
  provinceId,
}: {
  value: AddressSchemaType['city'] | undefined;
  onChange: (value: AddressSchemaType['city']) => void;
  provinceId: number | undefined;
}) {
  return (
    <Select
      onValueChange={(e) => {
        const cityObj = cities.filter((countie) => countie.id === Number(e))[0];
        if (cityObj) onChange(cityObj);
      }}
      value={value?.id?.toString() ?? ''}
      disabled={!provinceId}
    >
      <SelectTrigger>
        <SelectValue placeholder="شهر خودرا انتخاب کنید" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {provinceId
            ? cities
                .filter((city) => city.province_id === provinceId)
                .sort((a, b) => a.name.localeCompare(b.name, 'fa'))
                .map(({ id, name }) => (
                  <SelectItem key={id} value={id.toString()}>
                    {name}
                  </SelectItem>
                ))
            : null}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
