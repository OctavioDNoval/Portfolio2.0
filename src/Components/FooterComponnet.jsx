import { motion } from "framer-motion";
import { Mail, ArrowBigUp } from "lucide-react";
import { NamePlate } from "./UI/NamePlate";
import { SocialPlate } from "./UI/SocialPlate";

export const FooterComponnet = ({ name, lastname }) => {
	return (
		<footer className="footer">
			<motion.div
				className="footer-wrapper"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-60px" }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				<div className="footer-main">
					<div className="footer-personal-info">
						<NamePlate name={name} lastname={lastname} />
						<div className="footer-personal-desc">
							<p>
								Desarrollador Full Stack apasionado por crear experiencias
								digitales excepcionales y soluciones innovadoras.
							</p>
						</div>
						<SocialPlate />
					</div>
					<div className="footer-fast-nav">
						<h4>Navegación Rápida</h4>
						<ul>
							<li>
								<a href="#">Inicio</a>
							</li>
							<li>
								<a href="#projects">Proyectos</a>
							</li>
							<li>
								<a href="#skills">Habilidades</a>
							</li>
							<li>
								<a href="#contact">Contacto</a>
							</li>
						</ul>
					</div>
					<div className="footer-contact-a">
						<h4>¿Hablamos?</h4>
						<p>
							Siempre abierto a nuevas oportunidades y colaboraciones
							interesantes.
						</p>
						<a href="#contact">
							<Mail />
							<p>Iniciar conversación</p>
						</a>
					</div>
				</div>

				<div className="footer-copy">
					<p>© {new Date().getFullYear()} {name} {lastname}. Hecho con React.js & JavaScript</p>
					<a href="#">
						<ArrowBigUp />
					</a>
				</div>
			</motion.div>
		</footer>
	);
};
