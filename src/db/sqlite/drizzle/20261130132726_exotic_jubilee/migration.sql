CREATE TABLE `supplies` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`school` text NOT NULL,
	`category` text NOT NULL,
	`quantity` integer NOT NULL,
	`measure` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
