import { motion } from "framer-motion";
import { Code2, Server, Database } from "lucide-react";

const iconMap = {
	FrontEnd: Code2,
	BackEnd: Server,
	"Bases de datos": Database,
};

export const SkillCard = ({ title, stack, index = 0 }) => {
	const cleanTitle = title.replace(/[^\w\s]/g, "").trim();
	const Icon = iconMap[cleanTitle] || Code2;

	return (
		<motion.article
			className="skill-card"
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-60px" }}
			transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
		>
			<div className="skill-card-header">
				<div className="skill-card-icon">
					<Icon size={26} />
				</div>
				<h3 className="skill-card-title">{cleanTitle}</h3>
			</div>
			<div className="skill-card-divider" />
			<ul className="skill-card-list">
				{stack.map((s, i) => (
					<li key={i} className="skill-card-list-item">
						{s}
					</li>
				))}
			</ul>
		</motion.article>
	);
};
