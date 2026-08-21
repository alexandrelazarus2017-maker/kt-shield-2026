CREATE TABLE `stress_test_reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`tenantKey` varchar(64) NOT NULL,
	`state` enum('pending','available') NOT NULL DEFAULT 'pending',
	`outcome` enum('inconclusive','observed_with_limits') NOT NULL DEFAULT 'inconclusive',
	`scopeObservedJson` text,
	`evidenceProcessedJson` text,
	`findingsJson` text,
	`uncertaintiesJson` text,
	`recommendationsJson` text,
	`generatedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `stress_test_reports_id` PRIMARY KEY(`id`),
	CONSTRAINT `stress_test_reports_sessionId_unique` UNIQUE(`sessionId`)
);
--> statement-breakpoint
CREATE INDEX `stress_test_reports_tenant_idx` ON `stress_test_reports` (`tenantKey`,`state`);