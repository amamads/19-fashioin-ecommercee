import db from "@/db";
import fs from "fs";


type CsvValue = string | number | boolean | null | undefined;

function escapeCsv(value: CsvValue): string {
  if (value === null || value === undefined) {
    return "";
  }

  return `"${String(value)
    .replace(/\r?\n|\r/g, " ")
    .replace(/"/g, '""')}"`;
}

function csvRow(values: CsvValue[]) {
  return values.map(escapeCsv).join(",");
}

/**
 * ساخت مسیر دسته‌بندی
 *
 * مثال:
 * زنانه > لباس > شومیز
 */
function getCategoryPath(category: {
  name: string;
  parent?: {
    name: string;
    parent?: {
      name: string;
      parent?: any;
    } | null;
  } | null;
}): string {
  const names: string[] = [];

  let current: any = category;

  while (current) {
    names.unshift(current.name);
    current = current.parent;
  }

  return names.join(" > ");
}

async function main() {
  console.log("⏳ Reading products from db...");

  const products = await db.product.findMany({
    include: {
      category: {
        include: {
          parent: {
            include: {
              parent: {
                include: {
                  parent: true,
                },
              },
            },
          },
        },
      },

      images: {
        orderBy: {
          order: "asc",
        },
      },

      variants: {
        include: {
          color: true,
        },
      },

      features: true,
    },

    orderBy: {
      createdAt: "asc",
    },
  });

  console.log(`📦 Found ${products.length} products`);

  /*
   * ستون‌های استاندارد WooCommerce
   */
  const headers = [
    "ID",
    "Type",
    "SKU",
    "Name",
    "Published",
    "Is featured?",
    "Visibility in catalog",
    "Short description",
    "Description",
    "Tax status",
    "In stock?",
    "Stock",
    "Backorders allowed?",
    "Sold individually?",
    "Allow customer reviews?",
    "Sale price",
    "Regular price",
    "Categories",
    "Tags",
    "Images",
    "Parent",
    "Position",

    // Attribute 1 = Size
    "Attribute 1 name",
    "Attribute 1 value(s)",
    "Attribute 1 visible",
    "Attribute 1 global",

    // Attribute 2 = Color
    "Attribute 2 name",
    "Attribute 2 value(s)",
    "Attribute 2 visible",
    "Attribute 2 global",
  ];

  const rows: CsvValue[][] = [];

  rows.push(headers);

  let variationCount = 0;

  for (const product of products) {
    /*
     * -------------------------
     * اطلاعات عمومی محصول
     * -------------------------
     */

    const category = getCategoryPath(product.category);

    const images = product.images
      .map((image) => image.url)
      .filter(Boolean)
      .join(", ");

    /*
     * ویژگی‌های محصول
     *
     * ProductFeature:
     * title + value
     */
    const featureDescription = product.features
      .map((feature) => {
        return `<p><strong>${feature.title}:</strong> ${feature.value}</p>`;
      })
      .join("");

    const fullDescription = [
      product.description,
      featureDescription,
    ]
      .filter(Boolean)
      .join("\n");

    /*
     * قیمت
     *
     * اگر comparePrice وجود داشته باشد:
     *
     * comparePrice = Regular Price
     * price        = Sale Price
     *
     * در غیر این صورت:
     *
     * price = Regular Price
     */

    const regularPrice =
      product.comparePrice !== null &&
      product.comparePrice !== undefined
        ? product.comparePrice
        : product.price;

    const salePrice =
      product.comparePrice !== null &&
      product.comparePrice !== undefined
        ? product.price
        : "";

    /*
     * -------------------------
     * PRODUCT SIMPLE
     * -------------------------
     */

    if (product.variants.length === 0) {
      rows.push([
        "",

        "simple",

        product.id,

        product.name,

        product.isPublished ? "1" : "0",

        "0",

        "visible",

        product.shortDescription,

        fullDescription,

        "taxable",

        product.stock > 0 ? "1" : "0",

        product.stock,

        "0",

        "0",

        "1",

        salePrice,

        regularPrice,

        category,

        "",

        images,

        "",

        "0",

        "",

        "",

        "",

        "",

        "",

        "",

        "",

        "",
      ]);

      continue;
    }

    /*
     * -------------------------
     * PRODUCT VARIABLE
     * -------------------------
     */

    const sizes = [
      ...new Set(
        product.variants.map((variant) => variant.size)
      ),
    ];

    const colors = [
      ...new Set(
        product.variants
          .map((variant) => variant.color.name)
          .filter(Boolean)
      ),
    ];

    /*
     * مجموع موجودی Variationها
     */
    const totalVariantStock = product.variants.reduce(
      (total, variant) => total + variant.stock,
      0
    );

    /*
     * Parent Product
     */

    rows.push([
      "",

      "variable",

      // SKU
      product.id,

      product.name,

      product.isPublished ? "1" : "0",

      "0",

      "visible",

      product.shortDescription,

      fullDescription,

      "taxable",

      totalVariantStock > 0 ? "1" : "0",

      "",

      "0",

      "0",

      "1",

      "",

      "",

      category,

      "",

      images,

      "",

      "0",

      /*
       * Size
       */
      "Size",

      sizes.join(" | "),

      "1",

      "0",

      /*
       * Color
       */
      "Color",

      colors.join(" | "),

      "1",

      "0",
    ]);

    /*
     * -------------------------
     * VARIATIONS
     * -------------------------
     */

    product.variants.forEach((variant, index) => {
      rows.push([
        "",

        "variation",

        // SKU
        variant.id,

        `${product.name} - ${variant.size} - ${variant.color.name}`,

        "1",

        "0",

        "visible",

        "",

        "",

        "taxable",

        variant.stock > 0 ? "1" : "0",

        variant.stock,

        "0",

        "0",

        "1",

        salePrice,

        regularPrice,

        "",

        "",

        "",

        /*
         * Parent
         *
         * Parent باید SKU محصول اصلی باشد
         */
        product.id,

        String(index),

        /*
         * Size
         */
        "Size",

        variant.size,

        "1",

        "0",

        /*
         * Color
         */
        "Color",

        variant.color.name,

        "1",

        "0",
      ]);

      variationCount++;
    });
  }

  /*
   * -------------------------
   * WRITE CSV
   * -------------------------
   */

  const csv = rows
    .map((row) => csvRow(row))
    .join("\n");

  /*
   * BOM برای اینکه Excel فارسی را درست بخواند
   */
  const output = "\uFEFF" + csv;

  const outputPath = "data/woocommerce-products.csv";

  fs.writeFileSync(outputPath, output, "utf8");

  console.log("");
  console.log("================================");
  console.log("✅ Export completed successfully");
  console.log("================================");
  console.log(`📦 Products: ${products.length}`);
  console.log(`🔀 Variations: ${variationCount}`);
  console.log(`📄 File: ${outputPath}`);
  console.log("");
}

main()
  .catch((error) => {
    console.error("");
    console.error("❌ Export failed:");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });