import { motion } from "framer-motion";
import { SkillCard } from "./UI/SkillCard";

export const SkillsComponent = () => {
	const skills = [
		{
			id: 1,
			title: "FrontEnd",
			stack: [
				"HTML",
				"CSS",
				"React.js",
				"React Native",
				"JavaScript",
				"TypeScript",
			],
		},
		{
			id: 2,
			title: "BackEnd",
			stack: ["Java", "SpringBoot", "API REST", "Python"],
		},
		{
			id: 3,
			title: "Bases de datos",
			stack: ["SQL", "MySQL", "SQLite", "Firebase", "NoSQL"],
		},
	];

	return (
		<section id="skills" className="section">
			<motion.div
				className="section-title-container"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-60px" }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				<h2 className="section-title">Stack Tecnologico</h2>
			</motion.div>
			<div className="skills-card-container">
				{skills.map((s, i) => (
					<SkillCard
						key={s.id}
						index={i}
						title={s.title}
						stack={s.stack}
					/>
				))}
			</div>
		</section>
	);
};
