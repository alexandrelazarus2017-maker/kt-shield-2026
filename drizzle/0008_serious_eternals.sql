CREATE TABLE `mercado_livre_notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dedupeKey` varchar(64) NOT NULL,
	`topic` varchar(160) NOT NULL,
	`resource` varchar(512),
	`sellerId` varchar(64),
	`applicationId` varchar(64),
	`receivedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `mercado_livre_notifications_id` PRIMARY KEY(`id`),
	CONSTRAINT `mercado_livre_notifications_dedupeKey_unique` UNIQUE(`dedupeKey`)
);
--> statement-breakpoint
CREATE TABLE `mercado_livre_oauth_states` (
	`id` int AUTO_INCREMENT NOT NULL,
	`stateHash` varchar(64) NOT NULL,
	`redirectUri` text NOT NULL,
	`expiresAt` timestamp NOT NULL,
	`consumedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `mercado_livre_oauth_states_id` PRIMARY KEY(`id`),
	CONSTRAINT `mercado_livre_oauth_states_stateHash_unique` UNIQUE(`stateHash`)
);
