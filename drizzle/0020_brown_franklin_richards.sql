CREATE TABLE `content_package_approval_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`packageId` int NOT NULL,
	`action` enum('submitted','approved','rejected','expired','invalidated') NOT NULL,
	`actorOpenId` varchar(128),
	`detail` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `content_package_approval_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `content_packages` MODIFY COLUMN `status` enum('draft','queued','ready','ready_for_review','approved','rejected','expired','publishing','published','partial','blocked','failed') NOT NULL DEFAULT 'draft';--> statement-breakpoint
ALTER TABLE `content_packages` ADD `approvalRequired` boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `content_packages` ADD `approvedBy` varchar(128);--> statement-breakpoint
ALTER TABLE `content_packages` ADD `approvedAt` timestamp;--> statement-breakpoint
ALTER TABLE `content_packages` ADD `approvalTokenHash` varchar(64);--> statement-breakpoint
ALTER TABLE `content_packages` ADD `approvalExpiresAt` timestamp;--> statement-breakpoint
ALTER TABLE `content_packages` ADD `rejectedBy` varchar(128);--> statement-breakpoint
ALTER TABLE `content_packages` ADD `rejectedAt` timestamp;--> statement-breakpoint
ALTER TABLE `content_packages` ADD `rejectionReason` varchar(500);--> statement-breakpoint
CREATE INDEX `content_package_approval_package_created_idx` ON `content_package_approval_events` (`packageId`,`createdAt`);