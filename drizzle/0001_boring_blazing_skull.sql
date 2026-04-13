CREATE TABLE `quiz_results` (
	`id` int AUTO_INCREMENT NOT NULL,
	`student_name` varchar(255) NOT NULL,
	`student_email` varchar(320) NOT NULL,
	`total_score` int NOT NULL,
	`percentage_score` int NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quiz_results_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `student_answers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`quiz_result_id` int NOT NULL,
	`question_id` int NOT NULL,
	`student_answer` varchar(1) NOT NULL,
	`correct_answer` varchar(1) NOT NULL,
	`is_correct` int NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `student_answers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `student_answers` ADD CONSTRAINT `student_answers_quiz_result_id_quiz_results_id_fk` FOREIGN KEY (`quiz_result_id`) REFERENCES `quiz_results`(`id`) ON DELETE cascade ON UPDATE no action;