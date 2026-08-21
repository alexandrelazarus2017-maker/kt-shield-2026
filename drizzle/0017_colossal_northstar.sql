CREATE TABLE `content_channel_deliveries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`packageId` int NOT NULL,
	`channel` enum('instagram','facebook','tiktok','kwai','other') NOT NULL,
	`status` enum('pending','published','skipped','blocked','failed') NOT NULL DEFAULT 'pending',
	`externalUrl` text,
	`detail` text,
	`attemptedAt` timestamp,
	`publishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_channel_deliveries_id` PRIMARY KEY(`id`),
	CONSTRAINT `content_delivery_package_channel_unique` UNIQUE(`packageId`,`channel`)
);
--> statement-breakpoint
CREATE TABLE `content_operations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`operationKey` varchar(128) NOT NULL,
	`timezone` varchar(64) NOT NULL,
	`scheduleDescription` varchar(255) NOT NULL,
	`imagesPerPackage` int NOT NULL DEFAULT 3,
	`morningVideoRequired` boolean NOT NULL DEFAULT true,
	`automaticPublicationAuthorized` boolean NOT NULL DEFAULT false,
	`enabled` boolean NOT NULL DEFAULT false,
	`lastRunAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_operations_id` PRIMARY KEY(`id`),
	CONSTRAINT `content_operations_operationKey_unique` UNIQUE(`operationKey`)
);
--> statement-breakpoint
CREATE TABLE `content_package_assets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`packageId` int NOT NULL,
	`assetType` enum('image','video') NOT NULL,
	`position` int NOT NULL,
	`storageUrl` text NOT NULL,
	`altText` text NOT NULL,
	`status` enum('pending','ready','rejected') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_package_assets_id` PRIMARY KEY(`id`),
	CONSTRAINT `content_package_asset_unique` UNIQUE(`packageId`,`assetType`,`position`)
);
--> statement-breakpoint
CREATE TABLE `content_packages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`packageKey` varchar(128) NOT NULL,
	`slot` enum('morning','midday','evening','night') NOT NULL,
	`scheduledFor` timestamp NOT NULL,
	`title` varchar(255) NOT NULL,
	`caption` text NOT NULL,
	`status` enum('draft','queued','ready','publishing','published','partial','blocked','failed') NOT NULL DEFAULT 'draft',
	`createdBy` varchar(128) NOT NULL,
	`publishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_packages_id` PRIMARY KEY(`id`),
	CONSTRAINT `content_packages_packageKey_unique` UNIQUE(`packageKey`)
);
--> statement-breakpoint
CREATE INDEX `content_delivery_status_idx` ON `content_channel_deliveries` (`channel`,`status`);--> statement-breakpoint
CREATE INDEX `content_package_schedule_idx` ON `content_packages` (`scheduledFor`,`status`);