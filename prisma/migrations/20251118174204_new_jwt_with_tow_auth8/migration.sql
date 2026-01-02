/*
  Warnings:

  - You are about to drop the column `token` on the `Session` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."Session_token_key";

-- AlterTable
ALTER TABLE "public"."Session" DROP COLUMN "token";
