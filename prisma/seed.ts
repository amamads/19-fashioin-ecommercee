import db from "@/db";
import seedAttributes from "./seed/attributes";
import seedBanners from "./seed/banners";
import seedCategories from "./seed/categories";
import seedColors from "./seed/colors";
import seedSettings from "./seed/settings";
import seedProducts from "./seed/products";
import { seedUser } from "./seed/users";
import deleteSeeds from "./seed/deleteSeeds";

async function main() {
  await deleteSeeds();

  await seedUser();
  await seedSettings();
  await seedCategories();
  await seedColors();
  await seedAttributes();
  await seedBanners();
  await seedProducts();

  console.log("success seeding data to db");
}
main()
  .catch(console.error)
  .finally(async () => {
    await db.$disconnect();
  });
