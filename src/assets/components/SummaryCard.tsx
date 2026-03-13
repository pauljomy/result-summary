import Result from "./Result.tsx";
import data from "../../data.json";

export default function SummaryCard() {
  return (
    <div>
      {data.map((item) => {
        return (
          <Result icon={item.icon} subject={item.category} score={item.score} />
        );
      })}
    </div>
  );
}
