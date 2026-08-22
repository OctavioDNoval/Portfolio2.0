import { Code2, Server, Database, Smartphone, Wrench } from "lucide-react";
import { TechLogo } from "./TechLogo";

const iconMap = {
	FrontEnd: Code2,
	BackEnd: Server,
	"Bases de datos": Database,
	Mobile: Smartphone,
	Herramientas: Wrench,
};

export const SkillCard = ({ title, stack, active = false }) => {
	const cleanTitle = title.replace(/[^\w\s]/g, "").trim();
	const Icon = iconMap[cleanTitle] || Code2;

	return (
		<article className={`skill-card ${active ? "active" : ""}`}>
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
						<TechLogo name={s} />
						{s}
					</li>
				))}
			</ul>
		</article>
	);
};
