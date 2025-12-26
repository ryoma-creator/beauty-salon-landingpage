"use client";

interface SNSIcon {
  icon: string;
  href: string;
  label: string;
}

const snsIcons: SNSIcon[] = [
  { icon: "fa-brands fa-x-twitter", href: "#", label: "Twitter" },
  { icon: "fa-brands fa-line", href: "#", label: "LINE" },
  { icon: "fa-brands fa-youtube", href: "#", label: "YouTube" },
  { icon: "fa-brands fa-instagram", href: "#", label: "Instagram" },
];

export default function SNSIcons() {
    return (
      <ul className="list-none m-0 p-0 flex flex-col text-center gap-3">
        {snsIcons.map((sns, index) => (
          <li key={index}>
            <a 
              href={sns.href} 
              className="block text-gray-600 hover:text-[#8b6f7d] transition-colors bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md" 
              aria-label={sns.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={`${sns.icon} text-lg md:text-xl`}></i>
            </a>
          </li>
        ))}
      </ul>
    );
  }