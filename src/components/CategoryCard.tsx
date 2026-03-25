import Link from "next/link";

interface CategoryCardProps {
  href: string;
  icon: string;
  title: string;
  description: string;
  color?: string;
}

export default function CategoryCard({
  href,
  icon,
  title,
  description,
  color = "#2E7D32",
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md active:scale-[0.97] transition-all">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
        style={{ backgroundColor: `${color}18` }}>
        {icon}
      </div>
      <h3 className="font-semibold text-gray-800 text-sm leading-tight mb-1">
        {title}
      </h3>
      <p className="text-xs text-gray-500 leading-snug">{description}</p>
    </Link>
  );
}
