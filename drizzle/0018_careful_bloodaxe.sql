ALTER TABLE `content_operations` ADD `scheduleCronTaskUid` varchar(65);--> statement-breakpoint
ALTER TABLE `content_operations` ADD CONSTRAINT `content_operations_scheduleCronTaskUid_unique` UNIQUE(`scheduleCronTaskUid`);--> statement-breakpoint
CREATE INDEX `content_operation_schedule_task_idx` ON `content_operations` (`scheduleCronTaskUid`);