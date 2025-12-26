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
      <ul className="list-none m-0 p-0 flex flex-col text-center gap-[10px] fixed right-[20px] top-[80px] z-[999]">
        {snsIcons.map((sns, index) => (
          <li key={index}>
            <a 
              href={sns.href} 
              className="block text-white hover:text-[#8b6f7d] transition-colors" 
              aria-label={sns.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={`${sns.icon} text-2xl drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]`}></i>
            </a>
          </li>
        ))}
      </ul>
    );
  }