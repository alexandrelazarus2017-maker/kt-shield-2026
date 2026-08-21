CREATE TABLE `ai_pilot_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventId` varchar(128) NOT NULL,
	`inputHash` varchar(64) NOT NULL,
	`deterministicJson` text NOT NULL,
	`llmJson` text NOT NULL,
	`comparisonJson` text NOT NULL,
	`mode` enum('non_financial_pilot') NOT NULL DEFAULT 'non_financial_pilot',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ai_pilot_runs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `threat_artifacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`source` varchar(80) NOT NULL,
	`sourceUrl` text NOT NULL,
	`title` varchar(255) NOT NULL,
	`summary` text NOT NULL,
	`publishedAt` timestamp,
	`category` enum('phishing','pix','boleto','card','account','malware','social_engineering','chargeback','other') NOT NULL DEFAULT 'other',
	`fingerprint` varchar(191) NOT NULL,
	`status` enum('candidate','curated','archived') NOT NULL DEFAULT 'candidate',
	`collectedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `threat_artifacts_id` PRIMARY KEY(`id`),
	CONSTRAINT `threat_artifacts_fingerprint_unique` UNIQUE(`fingerprint`)
);
--> statement-breakpoint
CREATE INDEX `ai_pilot_runs_event_idx` ON `ai_pilot_runs` (`eventId`);