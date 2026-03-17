import ProblemCard from "../components/ProblemCard";
import "./Problems.css";

   const problems = [
  { title: "Depression", desc: "Feeling low? We are here to guide you." },
  { title: "Love Failure", desc: "Heal your heart and regain confidence." },
  { title: "Fear", desc: "Overcome your fears with expert help." },
  { title: "Betrayal", desc: "Find strength after being hurt." },
  { title: "Loneliness", desc: "Reconnect and rediscover joy." }
];

function Problems() {
  return (
    <div className="problems-page">
      <h2>Common Problems We Help With</h2>
      <div className="problems-grid">
        {problems.map((p, i) => (
          <ProblemCard key={i} title={p.title} desc={p.desc} />
        ))}
      </div>
    </div>
  );
}
export default Problems;
