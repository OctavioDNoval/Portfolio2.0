import { useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Link, X } from "lucide-react";

export const ProjectModal = ({ project, onClose }) => {
	const hasLiveUrl = project.liveUrl && project.liveUrl.trim() !== "";

	useEffect(() => {
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};

		document.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";

		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [onClose]);

	return (
		<motion.div
			className="project-modal-backdrop"
			onClick={onClose}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.25 }}
		>
			<motion.div
				className="project-modal"
				onClick={(e) => e.stopPropagation()}
				role="dialog"
				aria-modal="true"
				initial={{ opacity: 0, y: 60, scale: 0.96 }}
				animate={{ opacity: 1, y: 0, scale: 1 }}
				exit={{ opacity: 0, y: 60, scale: 0.96 }}
				transition={{ type: "spring", stiffness: 260, damping: 28 }}
			>
				<button
					className="project-modal-close"
					onClick={onClose}
					aria-label="Cerrar"
				>
					<X size={22} />
				</button>
				<motion.div
					className="project-modal-img"
					layoutId={`project-image-${project.id}`}
				>
					<img src={project.image} alt={project.title} />
				</motion.div>
				<div className="project-modal-body">
					<h3 className="project-modal-title">{project.title}</h3>
					<p className="project-modal-desc">{project.desc}</p>
					<div className="project-modal-tech">
						{project.techStack.map((t, i) => (
							<span key={i} className="card-tech">
								{t}
							</span>
						))}
					</div>
					<div className="project-modal-actions">
						<a
							href={project.gitUrl}
							className="card-a card-github"
							target="_blank"
							rel="noreferrer"
						>
							<Github size={22} />
							GitHub
						</a>
						<a
							href={hasLiveUrl ? project.liveUrl : undefined}
							className={`card-a card-link ${hasLiveUrl ? "" : "disabled"}`}
							onClick={hasLiveUrl ? undefined : (e) => e.preventDefault()}
							target={hasLiveUrl ? "_blank" : undefined}
							rel="noreferrer"
						>
							<Link size={22} />
							Live
						</a>
					</div>
				</div>
			</motion.div>
		</motion.div>
	);
};
