CREATE TABLE `subscription_checkout_intents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantKey` varchar(64) NOT NULL,
	`externalReference` varchar(128) NOT NULL,
	`plan` enum('Standard','Professional','Advanced') NOT NULL,
	`firstMonthPriceCents` int NOT NULL,
	`recurringPriceCents` int NOT NULL,
	`contractVersion` varchar(32) NOT NULL,
	`contractAcceptedAt` timestamp NOT NULL,
	`status` enum('pending','submitted','linked','expired','cancelled') NOT NULL DEFAULT 'pending',
	`providerPreapprovalId` varchar(191),
	`expiresAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subscription_checkout_intents_id` PRIMARY KEY(`id`),
	CONSTRAINT `subscription_checkout_intents_externalReference_unique` UNIQUE(`externalReference`),
	CONSTRAINT `subscription_checkout_intents_providerPreapprovalId_unique` UNIQUE(`providerPreapprovalId`)
);
--> statement-breakpoint
CREATE INDEX `subscription_intents_tenant_status_idx` ON `subscription_checkout_intents` (`tenantKey`,`status`);