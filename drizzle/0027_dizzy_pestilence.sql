CREATE TABLE `stress_test_evidence_receipts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` int NOT NULL,
	`tenantKey` varchar(64) NOT NULL,
	`source` enum('authorized_test_fixture','authorized_connector') NOT NULL,
	`kind` enum('integration_health','request_pattern','security_event') NOT NULL,
	`status` enum('observed','degraded','blocked_by_policy') NOT NULL,
	`observedAt` timestamp NOT NULL,
	`fingerprint` varchar(191) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `stress_test_evidence_receipts_id` PRIMARY KEY(`id`),
	CONSTRAINT `stress_test_evidence_receipts_fingerprint_unique` UNIQUE(`fingerprint`)
);
--> statement-breakpoint
CREATE INDEX `stress_test_evidence_session_idx` ON `stress_test_evidence_receipts` (`sessionId`,`tenantKey`,`observedAt`);