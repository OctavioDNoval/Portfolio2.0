import { useState } from "react";
import { useForm } from "@formspree/react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Loader2, AlertCircle } from "lucide-react";

const INITIAL_VALUES = { name: "", email: "", subject: "", message: "" };

const FloatingField = ({
	id,
	name,
	label,
	type = "text",
	textarea = false,
	value,
	onChange,
	active,
	onActivate,
}) => {
	const [focused, setFocused] = useState(false);
	const floated = focused || value.trim().length > 0;

	const handlers = {
		onFocus: () => {
			setFocused(true);
			onActivate(name);
		},
		onBlur: () => setFocused(false),
	};

	return (
		<div className="floating-field">
			<motion.label
				htmlFor={id}
				className="floating-label"
				animate={{
					y: floated ? 4 : 18,
					scale: floated ? 0.78 : 1,
					color: floated ? "#308ce3" : "#7c7c7c",
				}}
				transition={{ type: "spring", stiffness: 400, damping: 30 }}
			>
				{label}
			</motion.label>
			{textarea ? (
				<textarea
					id={id}
					name={name}
					value={value}
					onChange={onChange}
					placeholder=" "
					required
					className="form-input form-textarea"
					{...handlers}
				/>
			) : (
				<input
					id={id}
					name={name}
					type={type}
					value={value}
					onChange={onChange}
					placeholder=" "
					required
					className="form-input"
					{...handlers}
				/>
			)}
			{active && (
				<motion.span layoutId="field-focus-line" className="field-focus-line" />
			)}
		</div>
	);
};

export const ContactForm = () => {
	const [state, handleSubmit, reset] = useForm("mdkrbgnp");
	const [values, setValues] = useState(INITIAL_VALUES);
	const [activeField, setActiveField] = useState(null);

	const handleChange = (e) =>
		setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

	const handleReset = () => {
		reset();
		setValues(INITIAL_VALUES);
		setActiveField(null);
	};

	const errorMsg = state.errors
		? state.errors.getFormErrors?.()[0]?.message ||
		  "No se pudo enviar el mensaje. Intenta de nuevo."
		: null;

	return (
		<AnimatePresence mode="wait">
			{state.succeeded ? (
				<motion.div
					key="success"
					className="form-success"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.4, ease: "easeOut" }}
				>
					<motion.svg
						className="form-success-check"
						viewBox="0 0 52 52"
						initial={{ scale: 0.6, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
					>
						<motion.circle
							cx="26"
							cy="26"
							r="24"
							fill="none"
							stroke="var(--primary-color)"
							strokeWidth="2.5"
							initial={{ pathLength: 0 }}
							animate={{ pathLength: 1 }}
							transition={{ duration: 0.5, ease: "easeOut" }}
						/>
						<motion.path
							d="M15 26.5 L23 34 L37 19"
							fill="none"
							stroke="#22c55e"
							strokeWidth="3.5"
							strokeLinecap="round"
							strokeLinejoin="round"
							initial={{ pathLength: 0 }}
							animate={{ pathLength: 1 }}
							transition={{ duration: 0.35, delay: 0.5, ease: "easeOut" }}
						/>
					</motion.svg>
					<h4 className="form-success-title">¡Gracias!</h4>
					<p className="form-success-text">
						Tu mensaje fue enviado. Te responderé pronto.
					</p>
					<button type="button" className="form-success-btn" onClick={handleReset}>
						Enviar otro mensaje
					</button>
				</motion.div>
			) : (
				<motion.form
					key="form"
					className="form"
					onSubmit={handleSubmit}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.3, ease: "easeOut" }}
				>
					<div className="form-main-info">
						<div className="form-main-info-input-container">
							<FloatingField
								id="name-input"
								name="name"
								label="Nombre"
								value={values.name}
								onChange={handleChange}
								active={activeField === "name"}
								onActivate={setActiveField}
							/>
						</div>
						<div className="form-main-info-input-container">
							<FloatingField
								id="email-input"
								name="email"
								label="Email"
								type="email"
								value={values.email}
								onChange={handleChange}
								active={activeField === "email"}
								onActivate={setActiveField}
							/>
						</div>
					</div>

					<FloatingField
						id="asunto-input"
						name="subject"
						label="Asunto"
						value={values.subject}
						onChange={handleChange}
						active={activeField === "subject"}
						onActivate={setActiveField}
					/>

					<div className="form-textarea-container">
						<FloatingField
							id="msg-input"
							name="message"
							label="Mensaje"
							textarea
							value={values.message}
							onChange={handleChange}
							active={activeField === "message"}
							onActivate={setActiveField}
						/>
					</div>

					<AnimatePresence>
						{errorMsg && (
							<motion.p
								className="form-error"
								initial={{ opacity: 0, y: -8 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -8 }}
								transition={{ duration: 0.25 }}
							>
								<AlertCircle size={16} />
								{errorMsg}
							</motion.p>
						)}
					</AnimatePresence>

					<motion.button
						type="submit"
						className="form-submit-btn"
						disabled={state.submitting}
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.97 }}
					>
						<AnimatePresence mode="wait" initial={false}>
							{state.submitting ? (
								<motion.div
									key="sending"
									className="submit-content"
									initial={{ opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.2 }}
								>
									<Loader2 className="spinner" size={24} />
									Enviando...
								</motion.div>
							) : (
								<motion.div
									key="idle"
									className="submit-content"
									initial={{ opacity: 0, y: 8 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.2 }}
								>
									<Send size={24} />
									Enviar Mensaje
								</motion.div>
							)}
						</AnimatePresence>
					</motion.button>
				</motion.form>
			)}
		</AnimatePresence>
	);
};
