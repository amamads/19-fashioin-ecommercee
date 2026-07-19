import db from "@/db";
import seedCategories from "./seed/categories";
import seedSettings from "./seed/settings";
import seedAttributes from "./seed/attributes";
import seedBanners from "./seed/banners";
import seedColors from "./seed/colors";
// import seedProduct from "./seed/product";
import deleteSeeds from "./seed/deleteSeeds";
import seedProducts from "./seed/products";
import { seedUser } from "./seed/users";

async function main() {
  await deleteSeeds();

  await seedSettings();
  await seedCategories();
  await seedColors();
  await seedAttributes();
  await seedBanners();
  await seedProducts();
  // await seedProducts();
  await seedUser();
}
main()
  .catch(console.error)
  .finally(async () => {
    await db.$disconnect();
  });
