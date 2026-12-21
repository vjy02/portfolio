import { FOOTER_ITEMS } from "@/data/footer";
import { getDeployDate } from "@/lib/getDeployDate";

export const Footer = () => {
  const lastUpdated = getDeployDate();
  return (
    <footer className="text-gray-600 flex flex-col justify-between min-h-16 gap-10 mt-12">
      <div className="flex gap-8 text-sm">
        {FOOTER_ITEMS.map((footerItem) => (
          <a
            className="flex items-center gap-1 hover:text-gray-900 transition-colors"
            key={footerItem.name}
            href={footerItem.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <footerItem.icon className="h-4 w-4" />
            {footerItem.name}
          </a>
        ))}
      </div>
      <p className="text-xs text-gray-500">Last updated at {lastUpdated}</p>
    </footer>
  );
};
