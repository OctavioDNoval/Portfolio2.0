import { Github, Linkedin, Mail } from "lucide-react";

export const SocialPlate = () => {
	return (
		<>
			<div className="social-media-section">
				<a
					href="https://github.com/OctavioDNoval"
					className="social-icon-container"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="GitHub"
				>
					<Github size={24} color="white" />
				</a>
				<a
					href="https://www.linkedin.com/in/octavio-noval-ab159230b/"
					className="social-icon-container"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="LinkedIn"
				>
					<Linkedin size={24} color="white" />
				</a>
				<a
					href="mailto:odnr2004@gmail.com"
					className="social-icon-container"
					aria-label="Email"
				>
					<Mail size={24} color="white" />
				</a>
			</div>
		</>
	);
};
