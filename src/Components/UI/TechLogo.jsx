import {
	siHtml5,
	siCss,
	siJavascript,
	siTypescript,
	siReact,
	siTailwindcss,
	siOpenjdk,
	siSpringboot,
	siPython,
	siHibernate,
	siJsonwebtokens,
	siMysql,
	siSqlite,
	siFirebase,
	siMongodb,
	siPostgresql,
	siRedux,
	siExpo,
	siGit,
	siGithub,
	siDocker,
	siNetlify,
	siVercel,
} from "simple-icons";

const ICONS = {
	HTML: siHtml5,
	CSS: siCss,
	JavaScript: siJavascript,
	TypeScript: siTypescript,
	React: siReact,
	"React Native": siReact,
	"Tailwind CSS": siTailwindcss,
	Java: siOpenjdk,
	"Spring Boot": siSpringboot,
	Python: siPython,
	Hibernate: siHibernate,
	JWT: siJsonwebtokens,
	MySQL: siMysql,
	SQLite: siSqlite,
	Firebase: siFirebase,
	MongoDB: siMongodb,
	PostgreSQL: siPostgresql,
	Redux: siRedux,
	Expo: siExpo,
	Git: siGit,
	GitHub: siGithub,
	Docker: siDocker,
	Netlify: siNetlify,
	Vercel: siVercel,
};

const luminance = (hex) => {
	const c = hex.replace("#", "");
	const r = parseInt(c.slice(0, 2), 16) / 255;
	const g = parseInt(c.slice(2, 4), 16) / 255;
	const b = parseInt(c.slice(4, 6), 16) / 255;
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const TechLogo = ({ name }) => {
	const icon = ICONS[name];
	if (!icon) return null;

	const color = luminance(icon.hex) < 0.18 ? "#e5e7eb" : `#${icon.hex}`;

	return (
		<svg className="tech-logo" viewBox="0 0 24 24" fill={color} aria-hidden="true">
			<path d={icon.path} />
		</svg>
	);
};
