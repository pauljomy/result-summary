interface resultProps {
  icon: string;
  subject: string;
  score: number;
}

export default function Result({ icon, subject, score }: resultProps) {
  return (
    <div>
      <img src={icon} alt={`reaction icon`} />
      <p>{subject}</p>
      <p>{score}</p>
    </div>
  );
}
