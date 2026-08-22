import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, Link } from "lucide-react";

export const ProjectCard = ({
	title,
	techStack,
	image,
	gitUrl,
	liveUrl,
	desc,
	index = 0,
}) => {
	const hasLiveUrl = liveUrl && liveUrl.trim() !== "";
	const ref = useRef(null);

	const mx = useMotionValue(0.5);
	const my = useMotionValue(0.5);

	const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), {
		stiffness: 150,
		damping: 20,
	});
	const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), {
		stiffness: 150,
		damping: 20,
	});

	const spotX = useTransform(mx, [0, 1], ["0%", "100%"]);
	const spotY = useTransform(my, [0, 1], ["0%", "100%"]);

	const handleMouseMove = (e) => {
		const rect = ref.current?.getBoundingClientRect();
		if (!rect) return;
		mx.set((e.clientX - rect.left) / rect.width);
		my.set((e.clientY - rect.top) / rect.height);
	};

	const reset = () => {
		mx.set(0.5);
		my.set(0.5);
	};

	return (
		<motion.article
			ref={ref}
			className="project-card"
			style={{ rotateX, rotateY, transformPerspective: 1000 }}
			onMouseMove={handleMouseMove}
			onMouseLeave={reset}
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-60px" }}
			transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
		>
			<motion.div
				className="project-card-spotlight"
				style={{ left: spotX, top: spotY }}
			/>
			<div className="card-img-container">
				<div className="card-img-shine" />
				<img src={image} alt={title} className="card-img" />
			</div>
			<div className="card-info">
				<h3 className="card-title">{title}</h3>
				<p className="card-desc">{desc}</p>
				<div className="card-tech-stack-container">
					{techStack.map((t, i) => (
						<p key={i} className="card-tech">
							{t}
						</p>
					))}
				</div>
				<div className="card-a-container">
					<a href={gitUrl} className="card-a card-github">
						<Github size={24} />
						GitHub
					</a>
					<a
						href={hasLiveUrl ? liveUrl : ""}
						className={`card-a card-link ${hasLiveUrl ? "" : "disabled"}`}
						onClick={hasLiveUrl ? undefined : (e) => e.preventDefault()}
					>
						<Link size={24} />
						Link
					</a>
				</div>
			</div>
		</motion.article>
	);
};
