CREATE TABLE `mercado_pago_event_receipts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dedupeKey` varchar(191) NOT NULL,
	`externalPaymentId` varchar(191) NOT NULL,
	`topic` varchar(128) NOT NULL,
	`eventStatus` varchar(32) NOT NULL,
	`receivedAt` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `mercado_pago_event_receipts_id` PRIMARY KEY(`id`),
	CONSTRAINT `mercado_pago_event_receipts_dedupe_unique` UNIQUE(`dedupeKey`)
);
