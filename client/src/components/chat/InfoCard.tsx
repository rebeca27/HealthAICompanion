import { AlertTriangle } from "lucide-react";

interface InfoCardProps {
  title: string;
  content: string;
  items?: string[];
  linkText?: string;
  linkUrl?: string;
}

export default function InfoCard({ title, content, items, linkText, linkUrl }: InfoCardProps) {
  return (
    <div className="bg-white rounded-md border border-neutral-light p-3 mb-3">
      <h4 className="font-medium text-primary mb-2">{title}</h4>
      {content && <p className="mb-2">{content}</p>}
      
      {items && items.length > 0 && (
        <ul className="space-y-1 mb-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-warning mr-1.5 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      
      {linkText && linkUrl && (
        <a href={linkUrl} className="text-primary text-sm font-medium">
          {linkText}
        </a>
      )}
    </div>
  );
}
