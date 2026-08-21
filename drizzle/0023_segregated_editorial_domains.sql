CREATE TABLE IF NOT EXISTS `restricted_risk_records` (
  `id` int AUTO_INCREMENT NOT NULL,
  `recordKey` varchar(128) NOT NULL,
  `classification` enum('candidate','curated','archived') NOT NULL DEFAULT 'candidate',
  `riskBand` enum('low','medium','high','unknown') NOT NULL,
  `confidencePercent` int NOT NULL,
  `restrictedPayload` text NOT NULL,
  `educationalApproved` boolean NOT NULL DEFAULT false,
  `approvedAt` timestamp NULL,
  `createdBy` varchar(128) NOT NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `restricted_risk_records_id` PRIMARY KEY(`id`),
  CONSTRAINT `restricted_risk_records_recordKey_unique` UNIQUE(`recordKey`),
  KEY `restricted_risk_education_idx` (`educationalApproved`,`classification`),
  KEY `restricted_risk_creator_idx` (`createdBy`,`createdAt`)
);

CREATE TABLE IF NOT EXISTS `editorial_scenario_briefs` (
  `id` int AUTO_INCREMENT NOT NULL,
  `briefKey` varchar(128) NOT NULL,
  `restrictedRecordId` int NOT NULL,
  `theme` varchar(180) NOT NULL,
  `objective` varchar(500) NOT NULL,
  `fictionalScenario` text NOT NULL,
  `institutionalTone` varchar(120) NOT NULL,
  `languageLimits` text NOT NULL,
  `prohibitedElements` text NOT NULL,
  `status` enum('draft','approved_for_execution','rejected','expired') NOT NULL DEFAULT 'draft',
  `createdBy` varchar(128) NOT NULL,
  `reviewedBy` varchar(128) NULL,
  `reviewedAt` timestamp NULL,
  `expiresAt` timestamp NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `editorial_scenario_briefs_id` PRIMARY KEY(`id`),
  CONSTRAINT `editorial_scenario_briefs_briefKey_unique` UNIQUE(`briefKey`),
  KEY `editorial_brief_risk_idx` (`restrictedRecordId`,`status`),
  KEY `editorial_brief_execution_idx` (`status`,`expiresAt`)
);

CREATE TABLE IF NOT EXISTS `editorial_execution_jobs` (
  `id` int AUTO_INCREMENT NOT NULL,
  `jobKey` varchar(128) NOT NULL,
  `briefId` int NOT NULL,
  `status` enum('draft','prepared','ready_for_owner_review','blocked','completed') NOT NULL DEFAULT 'draft',
  `draftPackageKey` varchar(128) NULL,
  `internalDraftSummary` text NULL,
  `blockedReason` varchar(500) NULL,
  `createdBy` varchar(128) NOT NULL,
  `completedAt` timestamp NULL,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `editorial_execution_jobs_id` PRIMARY KEY(`id`),
  CONSTRAINT `editorial_execution_jobs_jobKey_unique` UNIQUE(`jobKey`),
  KEY `editorial_execution_brief_idx` (`briefId`,`status`),
  KEY `editorial_execution_status_idx` (`status`,`createdAt`)
);
