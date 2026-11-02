const fs = require("fs");

const inputFile = "woocommerce-products.csv";
const outputFile = "woocommerce-products-fixed.csv";

const baseUrl =
  "http://ams-ecommerce.local/wp-content/uploads/2026/08/";

const csv = fs.readFileSync(inputFile, "utf8");

const fixedCsv = csv.replace(
  /\/product\/(\d+\.jpg)/g,
  (_, filename) => `${baseUrl}product-${filename}`
);

fs.writeFileSync(outputFile, fixedCsv, "utf8");

console.log("CSV اصلاح شد!");
console.log(`فایل جدید: ${outputFile}`);