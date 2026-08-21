CREATE TABLE `owner_recovery_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ownerOpenId` varchar(128) NOT NULL,
	`state` enum('none','recovery_pending','recovery_verifying','recovery_completed','recovery_expired') NOT NULL DEFAULT 'none',
	`requestedAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` timestamp,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `owner_recovery_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `owner_security_factors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ownerOpenId` varchar(128) NOT NULL,
	`factorType` enum('linked_device','hardware_key','offline_codes','personal_email','kingstech_email') NOT NULL,
	`state` enum('not_configured','pending','active','revoked','expired') NOT NULL DEFAULT 'not_configured',
	`label` varchar(120),
	`referenceHash` varchar(64),
	`credentialId` varchar(1024),
	`publicKey` text,
	`signatureCounter` int NOT NULL DEFAULT 0,
	`verifiedAt` timestamp,
	`revokedAt` timestamp,
	`lastUsedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `owner_security_factors_id` PRIMARY KEY(`id`),
	CONSTRAINT `owner_security_factor_owner_type_unique` UNIQUE(`ownerOpenId`,`factorType`)
);
--> statement-breakpoint
CREATE INDEX `owner_recovery_owner_state_idx` ON `owner_recovery_requests` (`ownerOpenId`,`state`);--> statement-breakpoint
CREATE INDEX `owner_security_factor_owner_state_idx` ON `owner_security_factors` (`ownerOpenId`,`state`);