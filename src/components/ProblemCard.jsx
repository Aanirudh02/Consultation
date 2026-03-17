
import "./ProblemCard.css";

function ProblemCard({ title, desc }) {
  return (
    <motion.div
      className="problem-card"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3>{title}</h3>
      <p>{desc}</p>
    </motion.div>
  );
}
export default ProblemCard;
