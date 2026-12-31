import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SkillCard } from "./UI/SkillCard";
import { useMedia } from "../hooks/useMedia";

export const SkillsComponent = () => {
	const skills = [
		{
			id: 1,
			title: "FrontEnd",
			stack: [
				"HTML",
				"CSS",
				"JavaScript",
				"TypeScript",
				"React",
				"Tailwind CSS",
			],
		},
		{
			id: 2,
			title: "BackEnd",
			stack: ["Java", "Spring Boot", "Python", "Hibernate", "JWT"],
		},
		{
			id: 3,
			title: "Bases de datos",
			stack: ["MySQL", "SQLite", "Firebase", "MongoDB", "PostgreSQL"],
		},
		{
			id: 4,
			title: "Mobile",
			stack: ["React Native", "Redux", "Expo"],
		},
		{
			id: 5,
			title: "Herramientas",
			stack: ["Git", "GitHub", "Docker", "Netlify", "Vercel"],
		},
	];

	const n = skills.length;
	const [activeIndex, setActiveIndex] = useState(0);
	const [paused, setPaused] = useState(false);
	const sectionRef = useRef(null);
	const reduceMotion = useReducedMotion();
	const { isMobile } = useMedia();

	const paginate = useCallback(
		(dir) => {
			setActiveIndex((cur) => (cur + dir + n) % n);
		},
		[n]
	);

	useEffect(() => {
		const onKey = (e) => {
			// Ignore keys while typing or while another overlay (e.g. modal) is open
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) return;
			if (document.body.style.overflow === "hidden") return;

			// Only react when the skills section is visible
			const rect = sectionRef.current?.getBoundingClientRect();
			if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) return;

			if (e.key === "ArrowLeft") paginate(-1);
			if (e.key === "ArrowRight") paginate(1);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [paginate]);

	useEffect(() => {
		if (paused || reduceMotion) return;
		const id = setInterval(() => paginate(1), 4000);
		return () => clearInterval(id);
	}, [paginate, paused, reduceMotion]);

	const spacing = isMobile ? 200 : 250;

	const getOffset = (i) => {
		let d = i - activeIndex;
		if (d > n / 2) d -= n;
		if (d < -n / 2) d += n;
		return d;
	};

	return (
		<section id="skills" className="section" ref={sectionRef}>
			<motion.div
				className="section-title-container"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-60px" }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				<h2 className="section-title">Stack Tecnológico</h2>
			</motion.div>

			<motion.div
				className="coverflow"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-60px" }}
				transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
				onMouseEnter={() => setPaused(true)}
				onMouseLeave={() => setPaused(false)}
			>
				<button
					className="coverflow-arrow coverflow-arrow-left"
					onClick={() => paginate(-1)}
					aria-label="Anterior"
				>
					<ChevronLeft size={28} />
				</button>

				<motion.div
					className="coverflow-track"
					drag="x"
					dragConstraints={{ left: 0, right: 0 }}
					dragElastic={0.12}
					onDragEnd={(e, info) => {
						if (info.offset.x < -60) paginate(1);
						else if (info.offset.x > 60) paginate(-1);
					}}
				>
					{skills.map((s, i) => {
						const d = getOffset(i);
						const abs = Math.abs(d);
						return (
							<motion.div
								key={s.id}
								className="coverflow-item"
								animate={{
									rotateY: d * -26,
									x: d * spacing,
									scale: 1 - abs * 0.12,
									opacity: abs > 1.5 ? 0 : 1 - abs * 0.25,
									zIndex: 10 - abs,
								}}
								transition={{ type: "spring", stiffness: 260, damping: 30 }}
							>
								<SkillCard title={s.title} stack={s.stack} active={d === 0} />
							</motion.div>
						);
					})}
				</motion.div>

				<button
					className="coverflow-arrow coverflow-arrow-right"
					onClick={() => paginate(1)}
					aria-label="Siguiente"
				>
					<ChevronRight size={28} />
				</button>
			</motion.div>

			<div className="coverflow-dots">
				{skills.map((s, i) => (
					<button
						key={s.id}
						className={`coverflow-dot ${i === activeIndex ? "active" : ""}`}
						onClick={() => setActiveIndex(i)}
						aria-label={s.title}
					/>
				))}
			</div>
		</section>
	);
};
