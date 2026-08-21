CREATE TABLE `content_draft_jobs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ownerOpenId` varchar(128) NOT NULL,
	`name` varchar(120) NOT NULL,
	`scheduleCronTaskUid` varchar(65),
	`enabled` boolean NOT NULL DEFAULT true,
	`lastRunAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_draft_jobs_id` PRIMARY KEY(`id`),
	CONSTRAINT `content_draft_jobs_name_unique` UNIQUE(`name`),
	CONSTRAINT `content_draft_jobs_scheduleCronTaskUid_unique` UNIQUE(`scheduleCronTaskUid`)
);
--> statement-breakpoint
CREATE TABLE `content_drafts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`draftId` varchar(120) NOT NULL,
	`channel` enum('instagram','facebook','linkedin','whatsapp','site') NOT NULL,
	`format` enum('video','image','carousel','article','checklist') NOT NULL,
	`title` varchar(255) NOT NULL,
	`body` text NOT NULL,
	`cta` varchar(255) NOT NULL,
	`status` enum('draft','ready_for_review','approved','published') NOT NULL DEFAULT 'draft',
	`sourceUrls` text NOT NULL,
	`requiresHumanApproval` boolean NOT NULL DEFAULT true,
	`canPublishAutomatically` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `content_drafts_id` PRIMARY KEY(`id`),
	CONSTRAINT `content_drafts_draftId_unique` UNIQUE(`draftId`)
);
