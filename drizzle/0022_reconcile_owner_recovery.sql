CREATE TABLE IF NOT EXISTS `owner_security_events` (
  `id` int AUTO_INCREMENT NOT NULL,
  `ownerOpenId` varchar(128) NOT NULL,
  `action` enum('step_up_issued','step_up_consumed','offline_codes_generated','offline_code_used','factor_binding_blocked','sensitive_action_blocked') NOT NULL,
  `factorType` enum('linked_device','hardware_key','offline_codes','personal_email','kingstech_email'),
  `detail` varchar(500),
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `owner_security_events_id` PRIMARY KEY(`id`),
  KEY `owner_security_event_owner_created_idx` (`ownerOpenId`,`createdAt`)
);
