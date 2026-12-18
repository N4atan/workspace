CREATE TABLE `assets` (
	`id` text PRIMARY KEY UNIQUE,
	`description` text NOT NULL,
	`tag` text NOT NULL,
	`category` text NOT NULL,
	`status` text NOT NULL,
	`room_id` text NOT NULL,
	CONSTRAINT `fk_assets_room_id_rooms_id_fk` FOREIGN KEY (`room_id`) REFERENCES `rooms`(`id`) ON UPDATE CASCADE ON DELETE SET NULL
);
--> statement-breakpoint
CREATE TABLE `rooms` (
	`id` text PRIMARY KEY UNIQUE,
	`name` text NOT NULL,
	`school_id` text NOT NULL,
	CONSTRAINT `fk_rooms_school_id_schools_id_fk` FOREIGN KEY (`school_id`) REFERENCES `schools`(`id`) ON UPDATE CASCADE ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `schools` (
	`id` text PRIMARY KEY UNIQUE,
	`name` text NOT NULL
);
