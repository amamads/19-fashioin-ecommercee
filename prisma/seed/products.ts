import db from "@/db";
import { Size } from "@/generated/prisma/enums";
import { faSlugify } from "@/lib/utils";


// const productsToSeed = [
//     {
//         name: "لباس میدی دکلته الی",
//         categorySlug: "pyrahn-kwtah-mjlsy",
//         shortDescription: "یکی از آیتم‌های شیک و جذاب در دنیای مد زنانه.",
//         description: "لباس میدی دکلته الی با طراحی الهام گرفته از استایل‌های کلاسیک و مدرن، انتخابی بی‌نظیر برای خانم‌هایی است که به دنبال ظاهری شیک و همزمان راحت هستند.",
//         price: 989000,
//         comparePrice: 1111000,
//         imagePrefix: "shirt",
//         attrValues: ["پیراهن کوتاه", "مخمل", "ساعت شنی", "ساده"],
//         variants: [
//             { hex: "#7E1F5A", size: Size.M, stock: 8 },
//             { hex: "#6F6262", size: Size.L, stock: 5 },
//         ]
//     },
//     {
//         name: "شلوار جین مام استایل نیل",
//         categorySlug: "shlwar-mam-astayl",
//         shortDescription: "شلوار جین مام استایل با تن‌خور فوق‌العاده راحت و آزاد.",
//         description: "این شلوار از پارچه تمام پنبه ضخیم و باکیفیت تهیه شده که علاوه بر دوام بالا، استایلی روزمره و جذاب به شما می‌بخشد.",
//         price: 650000,
//         comparePrice: 780000,
//         imagePrefix: "pants",
//         attrValues: ["شلوار", "پنبه", "مستطیل", "طرح‌دار"],
//         variants: [
//             { hex: "#6E9CA6", size: Size.S, stock: 12 },
//             { hex: "#6F6262", size: Size.M, stock: 10 },
//             { hex: "#6F6262", size: Size.L, stock: 6 },
//         ]
//     },
//     {
//         name: "کت مازراتی کلاسیک آرتا",
//         categorySlug: "kt-w-jlyqh-rzmy",
//         shortDescription: "کت تک دکمه مازراتی مناسب برای استایل‌های رسمی و نیمه‌رسمی.",
//         description: "کت کلاسیک آرتا با ایستایی فوق‌العاده عالی و پارچه مازراتی درجه یک، انتخابی ایده‌آل برای مجالس و قرارهای کاری شماست.",
//         price: 1450000,
//         comparePrice: 1600000,
//         imagePrefix: "jacket",
//         attrValues: ["کت و شلوار", "ساتن", "ساعت شنی", "ساده"],
//         variants: [
//             { hex: "#4B5335", size: Size.M, stock: 4 },
//             { hex: "#C6B2A8", size: Size.L, stock: 7 },
//             { hex: "#C6B2A8", size: Size.XL, stock: 3 },
//         ]
//     },
//     {
//         name: "کراپ تاپ ورزشی فیت‌مکس",
//         categorySlug: "tap-w-krap-wrzshy",
//         shortDescription: "کراپ تاپ ریسینگ با خاصیت کشسانی بالا و تنفس‌پذیری عالی.",
//         description: "این کراپ تاپ مخصوص فعالیت‌های ورزشی سنگین و دویدن طراحی شده است. پارچه آن به سرعت رطوبت را جذب کرده و خشک می‌شود.",
//         price: 320000,
//         comparePrice: 390000,
//         imagePrefix: "shirt",
//         attrValues: ["شومیز", "پنبه", "مثلث وارونه", "مات"],
//         variants: [
//             { hex: "#F6A68B", size: Size.XS, stock: 15 },
//             { hex: "#EBE0DF", size: Size.S, stock: 20 },
//             { hex: "#EBE0DF", size: Size.M, stock: 10 },
//         ]
//     },
//     {
//         name: "سرهمی ابروبادی نسیم",
//         categorySlug: "sr-hmy-abr-w-bady",
//         shortDescription: "سرهمی خنک و سبک مناسب برای روزهای گرم تابستان.",
//         description: "پارچه ابروبادی این سرهمی بسیار لطیف بوده و ریزش فوق‌العاده‌ای روی بدن دارد. دارای کمرکش انعطاف‌پذیر جهت راحتی بیشتر.",
//         price: 790000,
//         comparePrice: 850000,
//         imagePrefix: "shirt",
//         attrValues: ["پیراهن کوتاه", "لینن", "گلابی", "ساده"],
//         variants: [
//             { hex: "#A58080", size: Size.M, stock: 9 },
//             { hex: "#A8969D", size: Size.L, stock: 12 },
//         ]
//     },
//     {
//         name: "شومیز نخی هاوایی",
//         categorySlug: "shwmyz-w-blwz-nkhy",
//         shortDescription: "شومیز گل‌دار نخی با طراحی شاد و تابستانه.",
//         description: "تولید شده از پارچه ۱۰۰٪ نخی ارگانیک، بسیار خنک با منافذ باز جهت عبور هوا که از تعریق جلوگیری می‌کند.",
//         price: 480000,
//         comparePrice: null,
//         imagePrefix: "shirt",
//         attrValues: ["شومیز", "پنبه", "سیب", "گل‌دار"],
//         variants: [
//             { hex: "#D49078", size: Size.S, stock: 8 },
//             { hex: "#DD956D", size: Size.M, stock: 14 },
//             { hex: "#DD956D", size: Size.L, stock: 11 },
//         ]
//     },
//     {
//         name: "پالتو چرم زمستانه کاترین",
//         categorySlug: "trnch-kt-w-paltw-chrm",
//         shortDescription: "پالتو بلند چرم صنعتی درجه یک با آستر گرم.",
//         description: "استایلی فوق‌العاده مدرن و لاکچری برای فصول سرد. این پالتو در برابر باد و باران کاملاً مقاوم بوده و تن‌خور اندامی شیکی دارد.",
//         price: 2450000,
//         comparePrice: 2800000,
//         imagePrefix: "jacket",
//         attrValues: ["کت و شلوار", "مخمل", "ساعت شنی", "براق"],
//         variants: [
//             { hex: "#6E0B14", size: Size.L, stock: 5 },
//             { hex: "#6E0B14", size: Size.XL, stock: 4 },
//             { hex: "#4B5335", size: Size.XXL, stock: 2 },
//         ]
//     },
//     {
//         name: "دامن راسته کتان آیدا",
//         categorySlug: "damn-rasth",
//         shortDescription: "دامن مِیدی کتان با چاک ملایم در پشت.",
//         description: "یک آیتم بسیار کاربردی برای استایل‌های روزمره و خیابانی. پارچه کتان ضخیم این دامن باعث می‌شود فرم ایستایی خود را کاملاً حفظ کند.",
//         price: 520000,
//         comparePrice: 590000,
//         imagePrefix: "pants",
//         attrValues: ["شلوار", "لینن", "مستطیل", "ساده"],
//         variants: [
//             { hex: "#C19277", size: Size.S, stock: 7 },
//             { hex: "#C19277", size: Size.M, stock: 10 },
//             { hex: "#A58080", size: Size.L, stock: 8 },
//         ]
//     },
//     {
//         name: "پیراهن مخمل مجلسی رویا",
//         categorySlug: "pyrahn-kwtah-mkhml",
//         shortDescription: "پیراهن کوتاه مخمل کوبیده با یقه قایقی ظریف.",
//         description: "پارچه مخمل مرغوب با درخشش ملایم در نور. انتخابی عالی و چشم‌نواز برای مهمانی‌ها و مجالس شبانه.",
//         price: 1200000,
//         comparePrice: 1350000,
//         imagePrefix: "shirt",
//         attrValues: ["پیراهن کوتاه", "مخمل", "ساعت شنی", "براق"],
//         variants: [
//             { hex: "#7E1F5A", size: Size.S, stock: 6 },
//             { hex: "#6E0B14", size: Size.M, stock: 8 },
//         ]
//     },
//     {
//         name: "شلوار کلاسیک مازراتی باران",
//         categorySlug: "shlwar-klasyk",
//         shortDescription: "شلوار پارچه‌ای راسته مناسب برای استایل اداری و رسمی.",
//         description: "دارای خط اتوی ماندگار و فاق بلند. پارچه کرپ مازراتی این محصول چروک نمی‌شود و زانو نمی‌اندازد.",
//         price: 690000,
//         comparePrice: 750000,
//         imagePrefix: "pants",
//         attrValues: ["شلوار", "ساتن", "گلابی", "مات"],
//         variants: [
//             { hex: "#6F6262", size: Size.M, stock: 12 },
//             { hex: "#6F6262", size: Size.L, stock: 15 },
//             { hex: "#A8969D", size: Size.XL, stock: 9 },
//         ]
//     }
// ];

const productsToSeed = [
    {
        name: "لباس میدی دکلته الی",
        // فرمول: نام دسته اصلی + نام زیردسته
        categorySlug: `${faSlugify("پیراهن کوتاه")}-${faSlugify("مجلسی")}`,
        shortDescription: "یکی از آیتم‌های شیک و جذاب در دنیای مد زنانه.",
        description: "لباس میدی دکلته الی با طراحی الهام گرفته از استایل‌های کلاسیک و مدرن، انتخابی بی‌نظیر برای خانم‌هایی است که به دنبال ظاهری شیک و همزمان راحت هستند.",
        price: 989000,
        comparePrice: 1111000,
        imagePrefix: "shirt",
        attrValues: ["پیراهن کوتاه", "مخمل", "ساعت شنی", "ساده"],
        variants: [
            { hex: "#7E1F5A", size: Size.M, stock: 8 },
            { hex: "#6F6262", size: Size.L, stock: 5 },
        ]
    },
    {
        name: "شلوار جین مام استایل نیل",
        categorySlug: `${faSlugify("شلوار")}-${faSlugify("مام استایل")}`,
        shortDescription: "شلوار جین مام استایل با تن‌خور فوق‌العاده راحت و آزاد.",
        description: "این شلوار از پارچه تمام پنبه ضخیم و باکیفیت تهیه شده که علاوه بر دوام بالا، استایلی روزمره و جذاب به شما می‌بخشد.",
        price: 650000,
        comparePrice: 780000,
        imagePrefix: "pants",
        attrValues: ["شلوار", "پنبه", "مستطیل", "طرح‌دار"],
        variants: [
            { hex: "#6E9CA6", size: Size.S, stock: 12 },
            { hex: "#6F6262", size: Size.M, stock: 10 },
            { hex: "#6F6262", size: Size.L, stock: 6 },
        ]
    },
    {
        name: "کت مازراتی کلاسیک آرتا",
        categorySlug: `${faSlugify("کت و جلیقه")}-${faSlugify("رسمی")}`, // 👈 اینجا خودش اسلاگ دقیق پریزما را می‌سازد
        shortDescription: "کت تک دکمه مازراتی مناسب برای استایل‌های رسمی و نیمه‌رسمی.",
        description: "کت کلاسیک آرتا با ایستایی فوق‌العاده عالی و پارچه مازراتی درجه یک، انتخابی ایده‌آل برای مجالس و قرارهای کاری شماست.",
        price: 1450000,
        comparePrice: 1600000,
        imagePrefix: "jacket",
        attrValues: ["کت و شلوار", "ساتن", "ساعت شنی", "ساده"],
        variants: [
            { hex: "#4B5335", size: Size.M, stock: 4 },
            { hex: "#C6B2A8", size: Size.L, stock: 7 },
            { hex: "#C6B2A8", size: Size.XL, stock: 3 },
        ]
    },
    {
        name: "کراپ تاپ ورزشی فیت‌مکس",
        categorySlug: `${faSlugify("تاپ و کراپ")}-${faSlugify("ورزشی")}`,
        shortDescription: "کراپ تاپ ریسینگ با خاصیت کشسانی بالا و تنفس‌پذیری عالی.",
        description: "این کراپ تاپ مخصوص فعالیت‌های ورزشی سنگین و دویدن طراحی شده است. پارچه آن به سرعت رطوبت را جذب کرده و خشک می‌شود.",
        price: 320000,
        comparePrice: 390000,
        imagePrefix: "shirt",
        attrValues: ["شومیز", "پنبه", "مثلث وارونه", "مات"],
        variants: [
            { hex: "#F6A68B", size: Size.XS, stock: 15 },
            { hex: "#EBE0DF", size: Size.S, stock: 20 },
            { hex: "#EBE0DF", size: Size.M, stock: 10 },
        ]
    },
    {
        name: "سرهمی ابروبادی نسیم",
        categorySlug: `${faSlugify("سرهمی")}-${faSlugify("ابر و بادی")}`, // 👈 تولید خودکار بر اساس منطق اصلی پروژه
        shortDescription: "سرهمی خنک و سبک مناسب برای روزهای گرم تابستان.",
        description: "پارچه ابروبادی این سرهمی بسیار لطیف بوده و ریزش فوق‌العاده‌ای روی بدن دارد. دارای کمرکش انعطاف‌پذیر جهت راحتی بیشتر.",
        price: 790000,
        comparePrice: 850000,
        imagePrefix: "shirt",
        attrValues: ["پیراهن کوتاه", "لینن", "گلابی", "ساده"],
        variants: [
            { hex: "#A58080", size: Size.M, stock: 9 },
            { hex: "#A8969D", size: Size.L, stock: 12 },
        ]
    },
    {
        name: "شومیز نخی هاوایی",
        categorySlug: `${faSlugify("شومیز و بلوز")}-${faSlugify("نخی")}`,
        shortDescription: "شومیز گل‌دار نخی با طراحی شاد و تابستانه.",
        description: "تولید شده از پارچه ۱۰۰٪ نخی ارگانیک، بسیار خنک با منافذ باز جهت عبور هوا که از تعریق جلوگیری می‌کند.",
        price: 480000,
        comparePrice: null,
        imagePrefix: "shirt",
        attrValues: ["شومیز", "پنبه", "سیب", "گل‌دار"],
        variants: [
            { hex: "#D49078", size: Size.S, stock: 8 },
            { hex: "#DD956D", size: Size.M, stock: 14 },
            { hex: "#DD956D", size: Size.L, stock: 11 },
        ]
    },
    {
        name: "پالتو چرم زمستانه کاترین",
        categorySlug: `${faSlugify("ترنچ کت و پالتو")}-${faSlugify("چرم")}`,
        shortDescription: "پالتو بلند چرم صنعتی درجه یک با آستر گرم.",
        description: "استایلی فوق‌العاده مدرن و لاکچری برای فصول سرد. این پالتو در برابر باد و باران کاملاً مقاوم بوده و تن‌خور اندامی شیکی دارد.",
        price: 2450000,
        comparePrice: 2800000,
        imagePrefix: "jacket",
        attrValues: ["کت و شلوار", "مخمل", "ساعت شنی", "براق"],
        variants: [
            { hex: "#6E0B14", size: Size.L, stock: 5 },
            { hex: "#6E0B14", size: Size.XL, stock: 4 },
            { hex: "#4B5335", size: Size.XXL, stock: 2 },
        ]
    },
    {
        name: "دامن راسته کتان آیدا",
        categorySlug: `${faSlugify("دامن")}-${faSlugify("راسته")}`,
        shortDescription: "دامن مِیدی کتان با چاک ملایم در پشت.",
        description: "یک آیتم بسیار کاربردی برای استایل‌های روزمره و خیابانی. پارچه کتان ضخیم این دامن باعث می‌شود فرم ایستایی خود را کاملاً حفظ کند.",
        price: 520000,
        comparePrice: 590000,
        imagePrefix: "pants",
        attrValues: ["شلوار", "لینن", "مستطیل", "ساده"],
        variants: [
            { hex: "#C19277", size: Size.S, stock: 7 },
            { hex: "#C19277", size: Size.M, stock: 10 },
            { hex: "#A58080", size: Size.L, stock: 8 },
        ]
    },
    {
        name: "پیراهن مخمل مجلسی رویا",
        categorySlug: `${faSlugify("پیراهن کوتاه")}-${faSlugify("مخمل")}`,
        shortDescription: "پیراهن کوتاه مخمل کوبیده با یقه قایقی ظریف.",
        description: "پارچه مخمل مرغوب با درخشش ملایم در نور. انتخابی عالی و چشم‌نواز برای مهمانی‌ها و مجالس شبانه.",
        price: 1200000,
        comparePrice: 1350000,
        imagePrefix: "shirt",
        attrValues: ["پیراهن کوتاه", "مخمل", "ساعت شنی", "براق"],
        variants: [
            { hex: "#7E1F5A", size: Size.S, stock: 6 },
            { hex: "#6E0B14", size: Size.M, stock: 8 },
        ]
    },
    {
        name: "شلوار کلاسیک مازراتی باران",
        categorySlug: `${faSlugify("شلوار")}-${faSlugify("کلاسیک")}`,
        shortDescription: "شلوار پارچه‌ای راسته مناسب برای استایل اداری و رسمی.",
        description: "دارای خط اتوی ماندگار و فاق بلند. پارچه کرپ مازراتی این محصول چروک نمی‌شود و زانو نمی‌اندازد.",
        price: 690000,
        comparePrice: 750000,
        imagePrefix: "pants",
        attrValues: ["شلوار", "ساتن", "گلابی", "مات"],
        variants: [
            { hex: "#6F6262", size: Size.M, stock: 12 },
            { hex: "#6F6262", size: Size.L, stock: 15 },
            { hex: "#A8969D", size: Size.XL, stock: 9 },
        ]
    },
    {
        name: "بارانی کلاسیک ضدآب تارا",
        categorySlug: `${faSlugify("ترنچ کت و پالتو")}-${faSlugify("کلاسیک")}`,
        shortDescription: "بارانی شش دکمه بلند با کمربند و آستر چهارخونه.",
        description: "این بارانی از پارچه مموری ضدآب درجه یک تهیه شده و تن‌خوری فوق‌العاده شیک برای روزهای بارانی پاییز و بهار دارد.",
        price: 1890000,
        comparePrice: 2100000,
        imagePrefix: "jacket",
        attrValues: ["کت و شلوار", "ساتن", "مستطیل", "مات"],
        variants: [
            { hex: "#4B5335", size: Size.M, stock: 6 },
            { hex: "#C6B2A8", size: Size.L, stock: 9 },
        ]
    },
    {
        name: "شومیز حریر مجلسی الگا",
        categorySlug: `${faSlugify("شومیز و بلوز")}-${faSlugify("مجلسی")}`,
        shortDescription: "شومیز حریر کرپ ظریف با آستین‌های کلوش پفی.",
        description: "طراحی یقه کرواتی و پارچه لخت و ریزش‌دار این شومیز، آن را به انتخابی عالی برای ست کردن با دامن‌های راسته یا شلوارهای کلاسیک تبدیل کرده است.",
        price: 680000,
        comparePrice: 750000,
        imagePrefix: "shirt",
        attrValues: ["شومیز", "ساتن", "ساعت شنی", "ساده"],
        variants: [
            { hex: "#EBE0DF", size: Size.S, stock: 11 },
            { hex: "#D49078", size: Size.M, stock: 14 },
            { hex: "#A8969D", size: Size.L, stock: 8 },
        ]
    },
    {
        name: "شلوار کتان بگ استایل کارگو",
        categorySlug: `${faSlugify("شلوار")}-${faSlugify("کارگو")}`,
        shortDescription: "شلوار کارگو کتان ۶ جیب با گشادی استاندارد.",
        description: "یک آیتم کاملاً اسپرت و ترندی برای طرفداران استایل استریت‌ور. دارای بند گت در مچ پا جهت تغییر فرم شلوار به اسلش.",
        price: 720000,
        comparePrice: null,
        imagePrefix: "pants",
        attrValues: ["شلوار", "پنبه", "گلابی", "طرح‌دار"],
        variants: [
            { hex: "#6E9CA6", size: Size.M, stock: 15 },
            { hex: "#4B5335", size: Size.L, stock: 12 },
        ]
    },
    {
        name: "کراپ تاپ کبریتی بیسیک",
        categorySlug: `${faSlugify("تاپ و کراپ")}-${faSlugify("بیسیک")}`,
        shortDescription: "کراپ تاپ یقه گرد نخی کبریتی مناسب استفاده روزمره.",
        description: "تهیه شده از پارچه بافت کبریتی ریز تمام پنبه با خاصیت کشسانی فوق‌العاده بالا که تغییر رنگ و فرم نمی‌دهد.",
        price: 240000,
        comparePrice: 290000,
        imagePrefix: "shirt",
        attrValues: ["شومیز", "پنبه", "مستطیل", "ساده"],
        variants: [
            { hex: "#EBE0DF", size: Size.XS, stock: 25 },
            { hex: "#6F6262", size: Size.S, stock: 30 },
            { hex: "#6F6262", size: Size.M, stock: 20 },
        ]
    },
    {
        name: "دامن کلوش چرم شاین",
        categorySlug: `${faSlugify("دامن")}-${faSlugify("کلوش")}`,
        shortDescription: "دامن کوتاه کلوش چرمی با ایستایی عروسکی.",
        description: "این دامن چرم جلوه براق و جذابی دارد و به خاطر برش کلوش و کمر پهنی که دارد، استایل شما را بسیار کشیده و خوش‌فرم نشان می‌دهد.",
        price: 590000,
        comparePrice: 680000,
        imagePrefix: "pants",
        attrValues: ["شلوار", "مخمل", "ساعت شنی", "براق"],
        variants: [
            { hex: "#6E0B14", size: Size.S, stock: 7 },
            { hex: "#7E1F5A", size: Size.M, stock: 5 },
        ]
    },
    {
        name: "سرهمی مجلسی کرپ الیزه",
        categorySlug: `${faSlugify("سرهمی")}-${faSlugify("مجلسی")}`,
        shortDescription: "اورال مجلسی شیک با کمربند سگک‌دار اختصاصی.",
        description: "پارچه کرپ الیزه این سرهمی ریزش عالی دارد. بالاتنه کار با طراحی چپ و راستی یقه، استایلی کشیده و بسیار باوقار ایجاد می‌کند.",
        price: 1390000,
        comparePrice: 1550000,
        imagePrefix: "shirt",
        attrValues: ["پیراهن کوتاه", "ساتن", "مثلث وارونه", "ساده"],
        variants: [
            { hex: "#7E1F5A", size: Size.M, stock: 8 },
            { hex: "#6F6262", size: Size.L, stock: 6 },
        ]
    },
    {
        name: "جلیقه جین زاپ‌دار ویو",
        categorySlug: `${faSlugify("کت و جلیقه")}-${faSlugify("اسپرت")}`,
        shortDescription: "جلیقه تک جین سنگ‌شور شده خنک و تابستانه.",
        description: "آیتمی عالی برای لیرینگ (چندلایه پوشیدن) استایل‌های تابستانه. جین ضخیم استاندارد با زاپ‌های ظریف دست‌دوز در لبه‌ها.",
        price: 540000,
        comparePrice: 620000,
        imagePrefix: "jacket",
        attrValues: ["کت و شلوار", "پنبه", "سیب", "طرح‌دار"],
        variants: [
            { hex: "#6E9CA6", size: Size.S, stock: 10 },
            { hex: "#6E9CA6", size: Size.M, stock: 14 },
        ]
    },
    {
        name: "پیراهن ماکسی ساحلی نخی",
        categorySlug: `${faSlugify("پیراهن کوتاه")}-${faSlugify("ساحلی")}`,
        shortDescription: "پیراهن بلند بنددار بسیار خنک و راحت مخصوص سفر.",
        description: "پارچه کاملاً نخی، بدون آبرفت و بسیار سبک. به دلیل گشادی ایده آل، راحتی بی‌نظیری را در روزهای گرم تابستان تجربه خواهید کرد.",
        price: 460000,
        comparePrice: null,
        imagePrefix: "shirt",
        attrValues: ["پیراهن کوتاه", "لینن", "گلابی", "گل‌دار"],
        variants: [
            { hex: "#DD956D", size: Size.M, stock: 18 },
            { hex: "#C19277", size: Size.L, stock: 15 },
        ]
    },
    {
        name: "شلوار جین اسکینی زارا",
        categorySlug: `${faSlugify("شلوار")}-${faSlugify("جین اسکینی")}`,
        shortDescription: "شلوار جین تمام کش جذب با فاق بلند تنخور فیت.",
        description: "این شلوار از پارچه دنیم با ۵٪ لیکرا (کشش بالا) ساخته شده که فرم پاها را کاملاً جمع کرده و بسیار راحت است.",
        price: 680000,
        comparePrice: 790000,
        imagePrefix: "pants",
        attrValues: ["شلوار", "پنبه", "ساعت شنی", "ساده"],
        variants: [
            { hex: "#6F6262", size: Size.S, stock: 12 },
            { hex: "#6F6262", size: Size.M, stock: 20 },
            { hex: "#6E9CA6", size: Size.L, stock: 10 },
        ]
    },
    {
        name: "بلوز بافت ظریف پاییزه",
        categorySlug: `${faSlugify("شومیز و بلوز")}-${faSlugify("بافت")}`,
        shortDescription: "بلوز آستین بلند بافت ریز بسیار نرم و لطیف.",
        description: "مناسب برای زیر پالتو و کت یا استفاده مجزا در پاییز. به هیچ وجه گلوله گلوله نمی‌شود و حساسیت پوستی ایجاد نمی‌کند.",
        price: 490000,
        comparePrice: 550000,
        imagePrefix: "shirt",
        attrValues: ["شومیز", "لینن", "مستطیل", "مات"],
        variants: [
            { hex: "#C6B2A8", size: Size.M, stock: 16 },
            { hex: "#A58080", size: Size.L, stock: 12 },
        ]
    }
];

export default async function seedProducts() {
    // ۱. مپ کردن تمام رنگ‌های موجود دیتابیس برای دسترسی سریع بر اساس HEX
    const existingColors = await db.color.findMany();
    const colorMap = new Map(existingColors.map(c => [c.hex.toUpperCase(), c.id]));

    // ۲. مپ کردن تمام اتریبیوت ولیوهای موجود دیتابیس بر اساس متن خود مقدار
    const existingAttrValues = await db.attributeValue.findMany();
    const attrValueMap = new Map(existingAttrValues.map(v => [v.value, v.id]));

    for (const p of productsToSeed) {
        // پیدا کردن دسته‌بندی با استفاده از slug
        const category = await db.category.findUnique({
            where: { slug: p.categorySlug },
        });

        if (!category) {
            console.warn(`⚠️ دسته‌بندی با اسلاگ "${p.categorySlug}" یافت نشد. محصول "${p.name}" رد شد.`);
            continue;
        }

        const productSlug = faSlugify(p.name);
        const totalStock = p.variants.reduce((sum, v) => sum + v.stock, 0);

        // ساخت یا آپدیت محصول اصلی
        const product = await db.product.upsert({
            where: { slug: productSlug },
            update: {},
            create: {
                name: p.name,
                slug: productSlug,
                shortDescription: p.shortDescription,
                description: p.description,
                price: p.price,
                comparePrice: p.comparePrice,
                stock: totalStock,
                isPublished: true,
                categoryId: category.id,
            },
        });

        // ۳. درج عکس‌های لوکال محصول (مثلا ۴ عکس متوالی برای هر محصول)
        // ابتدا عکس‌های قبلی این محصول را پاک می‌کنیم تا دیتا تکراری نشود

        // -------------------------------------------------------------
        // ۳. انتخاب ۴ عکس کاملاً رندوم و غیرتکراری از بین ۱۰ عکس موجود
        // -------------------------------------------------------------
        // ابتدا عکس‌های قبلی این محصول را پاک می‌کنیم
        await db.productImage.deleteMany({ where: { productId: product.id } });

        // ساخت یک آرایه از ۱ تا ۱۰ و شافل (مخلوط) کردن آن
        const availableImageIds = Array.from({ length: 10 }, (_, i) => i + 1);
        const shuffledImageIds = availableImageIds.sort(() => Math.random() - 0.5);

        // انتخاب ۴ عدد اول از آرایه شافل شده
        const randomImageIds = shuffledImageIds.slice(0, 4);

        // آماده‌سازی دیتای تصاویر برای درج در دیتابیس
        const imagesData = randomImageIds.map((imgId, index) => ({
            url: `/product/${imgId}.jpg`, // آدرس دقیق بر اساس پوشه شما با پسوند .jpg
            alt: `${p.name} - نمای شماره ${index + 1}`,
            order: index + 1,
            productId: product.id,
        }));

        // درج یکجای تصاویر در دیتابیس
        await db.productImage.createMany({ data: imagesData });

        // -------------------------------------------------------------
        // await db.productImage.deleteMany({ where: { productId: product.id } });

        // const imagesData = Array.from({ length: 4 }, (_, i) => ({
        //     url: `/products/${p.imagePrefix}-${i + 1}.png`,
        //     alt: `${p.name} - نمای شماره ${i + 1}`,
        //     order: i + 1,
        //     productId: product.id,
        // }));
        // await db.productImage.createMany({ data: imagesData });

        // // ۴. درج ویژگی‌های ثابت (ProductFeature)
        // await db.productFeature.deleteMany({ where: { productId: product.id } });
        // await db.productFeature.createMany({
        //     data: [
        //         { title: "کیفیت دوخت", value: "تضمین شده با دوخت صنعتی مزونی", productId: product.id },
        //         { title: "تعویض سایز", value: "امکان تعویض سایز تا ۴۸ ساعت پس از تحویل", productId: product.id }
        //     ]
        // });

        // ۵. اتصال مشخصات فیلترها (ProductAttribute)
        for (const valText of p.attrValues) {
            const valueId = attrValueMap.get(valText);
            if (valueId) {
                await db.productAttribute.upsert({
                    where: {
                        productId_attributeValueId: { productId: product.id, attributeValueId: valueId }
                    },
                    update: {},
                    create: { productId: product.id, attributeValueId: valueId }
                });
            }
        }

        // ۶. درج تنوع سایز و رنگ (ProductVariant)
        for (const variant of p.variants) {
            const colorId = colorMap.get(variant.hex.toUpperCase());
            if (!colorId) {
                console.warn(`⚠️ رنگ با هگز ${variant.hex} در دیتابیس یافت نشد.`);
                continue;
            }

            await db.productVariant.upsert({
                where: {
                    productId_colorId_size: {
                        productId: product.id,
                        colorId: colorId,
                        size: variant.size
                    }
                },
                update: { stock: variant.stock },
                create: {
                    productId: product.id,
                    colorId: colorId,
                    size: variant.size,
                    stock: variant.stock
                }
            });
        }
    }

}