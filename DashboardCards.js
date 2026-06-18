const cards = [
  {
    color: "blue",
    value: "1",
    title: "Total Employees"
  },
  {
    color: "green",
    value: "1",
    title: "Present Today"
  },
  {
    color: "red",
    value: "0",
    title: "Absent Today"
  },
  {
    color: "purple",
    value: "0%",
    title: "Avg Productivity"
  }
];

function DashboardCards() {
  return (
    <div className="cards">
      {cards.map((card, index) => (
        <div className="card" key={index}>

          <div className={`icon ${card.color}`}>
            <i className={`fa-solid ${card.icon}`}></i>
          </div>

          <div>
            <h2>{card.value}</h2>
            <p>{card.title}</p>
          </div>

        </div>
      ))}
    </div>
  );
}

export default DashboardCards;