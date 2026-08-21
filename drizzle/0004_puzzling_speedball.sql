CREATE TABLE `launch_enrollments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaignKey` varchar(64) NOT NULL,
	`provider` varchar(64) NOT NULL,
	`externalPaymentId` varchar(191) NOT NULL,
	`plan` enum('Standard','Professional','Advanced') NOT NULL,
	`paymentStatus` enum('pending','approved','rejected','refunded','cancelled') NOT NULL DEFAULT 'pending',
	`firstMonthPriceCents` int NOT NULL,
	`approvedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `launch_enrollments_id` PRIMARY KEY(`id`),
	CONSTRAINT `launch_enrollments_externalPaymentId_unique` UNIQUE(`externalPaymentId`)
);
