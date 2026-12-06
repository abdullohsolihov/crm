/*
  Warnings:

  - A unique constraint covering the columns `[center_id,name]` on the table `Branches` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name,phone]` on the table `Branches` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[branch_id,phone]` on the table `Staff` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Branches_name_key";

-- DropIndex
DROP INDEX "Branches_phone_key";

-- DropIndex
DROP INDEX "Staff_email_key";

-- CreateIndex
CREATE UNIQUE INDEX "Branches_center_id_name_key" ON "Branches"("center_id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Branches_name_phone_key" ON "Branches"("name", "phone");

-- CreateIndex
CREATE UNIQUE INDEX "Staff_branch_id_phone_key" ON "Staff"("branch_id", "phone");
