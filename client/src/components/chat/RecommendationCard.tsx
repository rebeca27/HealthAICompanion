import { Check } from "lucide-react";

interface RecommendationCardProps {
  title: string;
  items: string[];
}

export default function RecommendationCard({ title, items }: RecommendationCardProps) {
  return (
    <div className="bg-white rounded-md border border-neutral-light p-3 mb-3">
      <h4 className="font-medium text-primary mb-2">{title}</h4>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <Check className="h-5 w-5 text-secondary mr-1.5 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
