CREATE TABLE `threat_intelligence_operations` (
  `id` int AUTO_INCREMENT NOT NULL,
  `operationKey` varchar(128) NOT NULL,
  `scheduleCronTaskUid` varchar(65),
  `enabled` boolean NOT NULL DEFAULT false,
  `lastRunAt` timestamp,
  `lastCollectedCount` int NOT NULL DEFAULT 0,
  `lastAnalyzedCount` int NOT NULL DEFAULT 0,
  `lastFailedCount` int NOT NULL DEFAULT 0,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `threat_intelligence_operations_id` PRIMARY KEY(`id`),
  CONSTRAINT `threat_intelligence_operations_operationKey_unique` UNIQUE(`operationKey`),
  CONSTRAINT `threat_intelligence_operations_scheduleCronTaskUid_unique` UNIQUE(`scheduleCronTaskUid`)
);
--> statement-breakpoint
CREATE INDEX `threat_intelligence_schedule_task_idx` ON `threat_intelligence_operations` (`scheduleCronTaskUid`);
--> statement-breakpoint
INSERT INTO `threat_intelligence_operations` (`operationKey`, `enabled`)
VALUES ('public-threat-intelligence-2026', false)
ON DUPLICATE KEY UPDATE `operationKey` = VALUES(`operationKey`);
