CREATE TABLE `showcase_listing_metrics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`listingId` int NOT NULL,
	`dayKey` varchar(10) NOT NULL,
	`viewCount` int NOT NULL DEFAULT 0,
	`clickCount` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `showcase_listing_metrics_id` PRIMARY KEY(`id`)
);
