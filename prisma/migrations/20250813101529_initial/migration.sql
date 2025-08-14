-- CreateTable
CREATE TABLE `acs_users` (
    `users_pid` INTEGER NOT NULL AUTO_INCREMENT,
    `users_email` VARCHAR(191) NOT NULL,
    `users_name` VARCHAR(191) NULL,
    `users_password` VARCHAR(191) NOT NULL,
    `users_createdAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `users_updatedAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `acs_users_users_email_key`(`users_email`),
    PRIMARY KEY (`users_pid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `acs_roles` (
    `role_pid` INTEGER NOT NULL AUTO_INCREMENT,
    `role_name` VARCHAR(191) NOT NULL,
    `role_createdAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `role_updatedAt` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `acs_roles_role_name_key`(`role_name`),
    PRIMARY KEY (`role_pid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_AcsRolesToAcsUsers` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_AcsRolesToAcsUsers_AB_unique`(`A`, `B`),
    INDEX `_AcsRolesToAcsUsers_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_AcsRolesToAcsUsers` ADD CONSTRAINT `_AcsRolesToAcsUsers_A_fkey` FOREIGN KEY (`A`) REFERENCES `acs_roles`(`role_pid`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_AcsRolesToAcsUsers` ADD CONSTRAINT `_AcsRolesToAcsUsers_B_fkey` FOREIGN KEY (`B`) REFERENCES `acs_users`(`users_pid`) ON DELETE CASCADE ON UPDATE CASCADE;
