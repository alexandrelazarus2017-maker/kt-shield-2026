CREATE TABLE `launch_promotion_claims` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaignKey` varchar(64) NOT NULL,
	`externalPaymentId` varchar(191) NOT NULL,
	`externalReference` varchar(128) NOT NULL,
	`claimedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `launch_promotion_claims_id` PRIMARY KEY(`id`),
	CONSTRAINT `launch_promotion_claims_externalPaymentId_unique` UNIQUE(`externalPaymentId`),
	CONSTRAINT `launch_promotion_claims_externalReference_unique` UNIQUE(`externalReference`)
);
