import React from "react";

export default function AgentIndex({ agents = [] }) {
	return (
		<main className="agent-index">
			<header className="agent-index__header">
				<h1>Agent Reliability Index</h1>
				<p>Review and compare agent reliability.</p>
			</header>

			{agents.length === 0 ? (
				<p className="agent-index__empty">No agents available.</p>
			) : (
				<ul className="agent-index__list">
					{agents.map((agent) => (
						<li className="agent-index__item" key={agent.id ?? agent.name}>
							<span>{agent.name}</span>
							<span>{agent.reliability ?? "—"}</span>
						</li>
					))}
				</ul>
			)}
		</main>
	);
}
