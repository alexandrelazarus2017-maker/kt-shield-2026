CREATE TABLE `meta_inbox_messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`eventKey` varchar(191) NOT NULL,
	`providerMessageId` varchar(191) NOT NULL,
	`channel` enum('messenger','instagram','whatsapp','unknown') NOT NULL DEFAULT 'unknown',
	`direction` enum('inbound','outbound') NOT NULL DEFAULT 'inbound',
	`conversationKey` varchar(64) NOT NULL,
	`senderKey` varchar(64) NOT NULL,
	`content` text NOT NULL,
	`messageType` varchar(64) NOT NULL,
	`status` enum('new','in_review','answered','archived','ignored') NOT NULL DEFAULT 'new',
	`receivedAt` timestamp NOT NULL,
	`handledAt` timestamp,
	`handledBy` varchar(64),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `meta_inbox_messages_id` PRIMARY KEY(`id`),
	CONSTRAINT `meta_inbox_messages_eventKey_unique` UNIQUE(`eventKey`)
);
--> statement-breakpoint
CREATE INDEX `meta_inbox_status_received_idx` ON `meta_inbox_messages` (`status`,`receivedAt`);--> statement-breakpoint
CREATE INDEX `meta_inbox_conversation_received_idx` ON `meta_inbox_messages` (`conversationKey`,`receivedAt`);