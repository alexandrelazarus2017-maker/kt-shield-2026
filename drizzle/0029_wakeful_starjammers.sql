CREATE TABLE `internal_interactive_videos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`videoKey` varchar(128) NOT NULL,
	`title` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`storageUrl` text NOT NULL,
	`durationSeconds` int,
	`hasNarration` boolean NOT NULL DEFAULT false,
	`isInteractiveEducational` boolean NOT NULL DEFAULT false,
	`status` enum('internal_draft','needs_revision','archived') NOT NULL DEFAULT 'internal_draft',
	`createdBy` varchar(128) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `internal_interactive_videos_id` PRIMARY KEY(`id`),
	CONSTRAINT `internal_interactive_videos_videoKey_unique` UNIQUE(`videoKey`)
);
--> statement-breakpoint
CREATE INDEX `internal_interactive_video_status_idx` ON `internal_interactive_videos` (`status`,`updatedAt`);