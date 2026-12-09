CREATE TABLE `timesheet` (
	`id` text PRIMARY KEY,
	`user_id` text NOT NULL,
	`date` text NOT NULL,
	`time_in` text,
	`time_out` text,
	`break_start` text,
	`break_end` text,
	`total_hours` text,
	`reason` text NOT NULL,
	`justification` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_timesheet_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE CASCADE ON DELETE CASCADE
);
