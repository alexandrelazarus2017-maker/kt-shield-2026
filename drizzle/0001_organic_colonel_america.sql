CREATE TABLE `showcase_listings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantKey` varchar(191) NOT NULL,
	`sellerDisplayName` varchar(191) NOT NULL,
	`productTitle` varchar(255) NOT NULL,
	`productDescription` text NOT NULL,
	`category` varchar(120),
	`imageUrl` text,
	`officialUrl` text NOT NULL,
	`status` enum('draft','pending','approved','published','paused','expired','rejected') NOT NULL DEFAULT 'draft',
	`consentVersion` varchar(64),
	`consentedAt` timestamp,
	`approvedAt` timestamp,
	`startsAt` timestamp,
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `showcase_listings_id` PRIMARY KEY(`id`)
);
