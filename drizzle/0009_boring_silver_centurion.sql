CREATE TABLE `stress_test_sessions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tenantKey` varchar(64) NOT NULL,
	`experiencePlan` enum('Advanced') NOT NULL DEFAULT 'Advanced',
	`status` enum('active','expired','cancelled') NOT NULL DEFAULT 'active',
	`startsAt` timestamp NOT NULL,
	`expiresAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `stress_test_sessions_id` PRIMARY KEY(`id`),
	CONSTRAINT `stress_test_sessions_tenant_unique` UNIQUE(`tenantKey`)
);
