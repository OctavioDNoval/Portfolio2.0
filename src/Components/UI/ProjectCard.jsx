import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const ProjectCard = ({ id, title, image, techStack, index = 0, onOpen }) => {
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

	const handleOpen = () => {
		onOpen?.();
	};

	const handleKeyDown = (e) => {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			handleOpen();
		}
	};

	return (
		<motion.article
			ref={ref}
			className="project-card"
			style={{ rotateX, rotateY, transformPerspective: 1000 }}
			onMouseMove={handleMouseMove}
			onMouseLeave={reset}
			onClick={handleOpen}
			onKeyDown={handleKeyDown}
			role="button"
			tabIndex={0}
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-60px" }}
			transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
		>
			<motion.div
				className="project-card-spotlight"
				style={{ left: spotX, top: spotY }}
			/>
			<motion.div className="card-img-container" layoutId={`project-image-${id}`}>
				<div className="card-img-shine" />
				<img src={image} alt={title} className="card-img" />
			</motion.div>
			<div className="card-info">
				<h3 className="card-title">{title}</h3>
				<div className="card-footer">
					<span className="card-tech-count">
						{techStack.length} tecnologías
					</span>
					<span className="card-open">
						Ver detalles
						<ChevronDown size={16} />
					</span>
				</div>
			</div>
		</motion.article>
	);
};
