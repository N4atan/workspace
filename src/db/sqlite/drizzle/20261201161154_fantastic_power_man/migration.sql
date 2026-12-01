CREATE TABLE `supplies_log` (
	`id` text PRIMARY KEY,
	`supply_id` text NOT NULL,
	`action` text NOT NULL,
	`school` text NOT NULL,
	`quantity` integer NOT NULL,
	`observations` text,
	`user_id` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_supplies_log_supply_id_supplies_id_fk` FOREIGN KEY (`supply_id`) REFERENCES `supplies`(`id`) ON UPDATE CASCADE ON DELETE CASCADE,
	CONSTRAINT `fk_supplies_log_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE CASCADE ON DELETE CASCADE
);
