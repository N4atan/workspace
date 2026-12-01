ALTER TABLE `supplies_log` RENAME COLUMN `observations` TO `mov_type`;--> statement-breakpoint
ALTER TABLE `supplies_log` RENAME COLUMN `action` TO `observation`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_supplies_log` (
	`id` text PRIMARY KEY,
	`supply_id` text NOT NULL,
	`mov_type` text NOT NULL,
	`school` text NOT NULL,
	`quantity` integer NOT NULL,
	`observation` text,
	`user_id` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_supplies_log_supply_id_supplies_id_fk` FOREIGN KEY (`supply_id`) REFERENCES `supplies`(`id`) ON UPDATE CASCADE ON DELETE CASCADE,
	CONSTRAINT `fk_supplies_log_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE CASCADE ON DELETE CASCADE
);
--> statement-breakpoint
INSERT INTO `__new_supplies_log`(`id`, `supply_id`, `observation`, `school`, `quantity`, `mov_type`, `user_id`, `created_at`) SELECT `id`, `supply_id`, `observation`, `school`, `quantity`, `mov_type`, `user_id`, `created_at` FROM `supplies_log`;--> statement-breakpoint
DROP TABLE `supplies_log`;--> statement-breakpoint
ALTER TABLE `__new_supplies_log` RENAME TO `supplies_log`;--> statement-breakpoint
PRAGMA foreign_keys=ON;