-- Move the old tutorial tables aside and create the auth tables used by the API.
-- Existing data stays available in User_legacy/Post_legacy.

ALTER TABLE IF EXISTS "Post" RENAME TO "Post_legacy";
ALTER TABLE IF EXISTS "User" RENAME TO "User_legacy";

ALTER TABLE IF EXISTS "User_legacy"
RENAME CONSTRAINT "User_pkey" TO "User_legacy_pkey";

ALTER INDEX IF EXISTS "User_email_key" RENAME TO "User_legacy_email_key";

DROP TABLE IF EXISTS "ActivationToken" CASCADE;

CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "firstName" TEXT,
    "lastName" TEXT,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ActivationToken" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "used" BOOLEAN NOT NULL DEFAULT false,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ActivationToken_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE UNIQUE INDEX "ActivationToken_token_key" ON "ActivationToken"("token");

ALTER TABLE "ActivationToken"
ADD CONSTRAINT "ActivationToken_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
