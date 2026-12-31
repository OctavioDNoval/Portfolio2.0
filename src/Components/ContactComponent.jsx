import { motion } from "framer-motion";
import { ContactForm } from "./UI/ContactForm";
import { Send, Mail, Phone, MapPin } from "lucide-react";
import { SocialPlate } from "./UI/SocialPlate";

export const ContactComponent = () => {
	return (
		<section id="contact" className="section">
			<motion.div
				className="section-title-container"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-60px" }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				<h2 className="section-title">¡Contactame!</h2>
			</motion.div>
			<div className="contact-cards-section ">
				<motion.div
					className="form-container card-hover"
					initial={{ opacity: 0, x: -50 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true, margin: "-60px" }}
					transition={{ duration: 0.6, ease: "easeOut" }}
				>
					<div className="form-title-container">
						<div className="form-title-icon">
							<Send color="white" size={28} />
						</div>
						<h3 className="form-title">Enviame un mensaje</h3>
					</div>
					<ContactForm />
				</motion.div>
				<motion.div
					className="contact-cards"
					initial={{ opacity: 0, x: 50 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true, margin: "-60px" }}
					transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
				>
					<div className="contact-info-card card-hover">
						<h3 className="contact-info-title">Info. de Contacto</h3>
						<ul className="contact-info-list">
							<li className="contact-info-list-items">
								<div className="contact-icon-container">
									<Mail />
								</div>
								<div className="contact-info">
									<h4>Email</h4>
									<p>
										<a href="mailto:odnr2004@gmail.com">odnr2004@gmail.com</a>
									</p>
								</div>
							</li>

							<li className="contact-info-list-items">
								<div className="contact-icon-container">
									<Phone />
								</div>
								<div className="contact-info">
									<h4>Teléfono</h4>
									<p>
										<a href="tel:+5492235913715">+54 9 223 591 3715</a>
									</p>
								</div>
							</li>

							<li className="contact-info-list-items">
								<div className="contact-icon-container">
									<MapPin />
								</div>
								<div className="contact-info">
									<h4>Ubicación</h4>
									<p>Mar del Plata, Buenos Aires, Argentina</p>
								</div>
							</li>
						</ul>
					</div>
					<div className="social-card card-hover">
						<h3 className="contact-info-title">Seguime en redes</h3>
						<SocialPlate />
					</div>

					<div className="disponibility-card card-hover">
						<div className="status-dot"></div>
						<h4>Disponible para nuevos proyectos</h4>
						<p>Actualmente acepto nuevos proyectos y colaboraciones</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
};
