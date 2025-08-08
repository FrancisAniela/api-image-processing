-- CreateTable
CREATE TABLE `annotations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NULL,
    `description` VARCHAR(1000) NULL,
    `path` VARCHAR(1000) NULL,
    `image_id` INTEGER NOT NULL,
    `origin` INTEGER NOT NULL,
    `type` VARCHAR(100) NULL,

    INDEX `annotations_image_FK`(`image_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `images` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `uuid` VARCHAR(36) NOT NULL,
    `path` VARCHAR(500) NULL,
    `origin` VARCHAR(100) NULL DEFAULT 'TCGA',
    `subject_id` INTEGER NULL,
    `type` INTEGER NOT NULL,
    `description` VARCHAR(100) NULL,
    `name` VARCHAR(100) NULL,

    INDEX `images_subjects_FK`(`subject_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `process` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `type` INTEGER NULL,
    `status` INTEGER NULL,
    `images_id` INTEGER NOT NULL,
    `start_date` DATETIME(0) NOT NULL DEFAULT (utc_time()),
    `end_date` DATETIME(0) NULL,

    INDEX `process_images_FK`(`images_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `segmentations` (
    `id` INTEGER NULL,
    `type` INTEGER NOT NULL,
    `annotation_id` INTEGER NOT NULL,
    `name` VARCHAR(100) NULL,
    `path` VARCHAR(100) NULL,
    `observation` VARCHAR(100) NULL,
    `image_id` INTEGER NOT NULL,

    INDEX `segmentations_images_FK`(`image_id`),
    INDEX `segmentations_annotations_FK`(`annotation_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `subjects` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `uuid` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `annotations` ADD CONSTRAINT `annotations_image_FK` FOREIGN KEY (`image_id`) REFERENCES `images`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `images` ADD CONSTRAINT `images_subjects_FK` FOREIGN KEY (`subject_id`) REFERENCES `subjects`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `process` ADD CONSTRAINT `process_images_FK` FOREIGN KEY (`images_id`) REFERENCES `images`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `segmentations` ADD CONSTRAINT `segmentations_annotations_FK` FOREIGN KEY (`annotation_id`) REFERENCES `annotations`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `segmentations` ADD CONSTRAINT `segmentations_images_FK` FOREIGN KEY (`image_id`) REFERENCES `images`(`id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
