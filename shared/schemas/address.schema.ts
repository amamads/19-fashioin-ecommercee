import { z } from 'zod';
import cities from '@/shared/consts/cities.json';
import provinces from '@/shared/consts/provinces.json';

export const addressSchema = z.object({
  title: z
    .string()
    .min(1, 'عنوان آدرس را وارد کنید')
    .max(50, 'عنوان آدرس نباید بیشتر از ۵۰ کاراکتر باشد'),

  fullName: z
    .string()
    .min(1, 'نام و نام خانوادگی را وارد کنید')
    .max(100, 'نام و نام خانوادگی نباید بیشتر از ۱۰۰ کاراکتر باشد'),

  phone: z
    .string()
    .min(1, 'شماره تلفن را وارد کنید')
    .regex(/^09\d{9}$/, 'شماره تلفن معتبر نیست (مثال: 09123456789)'),

  province: z
    .object(
      {
        id: z.number(),
        name: z.string(),
        slug: z.string(),
        tel_prefix: z.string(),
      },
      { message: 'استان خود را انتخاب کنید' },
    )
    .transform((val) => val.name),

  city: z
    .object(
      {
        id: z.number(),
        name: z.string(),
        slug: z.string(),
        province_id: z.number(),
      },
      { message: 'شهرستان خود را انتخاب کنید' },
    )
    .transform((val) => val.name),

  address: z
    .string()
    .min(10, 'آدرس باید حداقل ۱۰ کاراکتر باشد')
    .max(500, 'آدرس نباید بیشتر از ۵۰۰ کاراکتر باشد'),

  postalCode: z.string().regex(/^\d{10}$/, 'کد پستی باید ۱۰ رقم باشد'),
  isDefault: z.boolean().default(false),
});

export type AddressSchemaType = z.input<typeof addressSchema>;
export type AddressSchemaOutputType = z.output<typeof addressSchema>;

export const addressFormDefaultData = {
  title: 'خانه',
  fullName: 'امیرمحمد صادقی',
  phone: '09204670120',
  postalCode: '4561527788',
  province: provinces[0],
  city: cities[0],
  address: 'اراک ، خ مطهری ، ک ۱۰ متری دوم ، ک سحر ، پ ۱۲ ، طبقه ۴ واحد ۸',
  isDefault: false,
};
// export const addressFormDefaultData = {
//   title: 'خانه',
//   fullName: '',
//   phone: '',
//   address: '',
//   postalCode: '',
//   province: undefined,
//   city: undefined,
//   isDefault: false,
// };
