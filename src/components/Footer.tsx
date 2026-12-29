import Link from "next/link";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterColuna = {
  titulo: string;
  links: FooterLink[];
};

const colunasFooter: FooterColuna[] = [
  {
    titulo: "Sobre",
    links: [
      { label: "Sobre o MD3", href: "/sobre" },
      { label: "Integrantes", href: "/integrantes" },
      { label: "Projeto de Portfólio", href: "/sobre#portfolio" },
    ],
  },
  {
    titulo: "Conteúdo",
    links: [
      { label: "Episódios", href: "/episodios" },
      { label: "Reviews do Djoko", href: "/reviews" },
      { label: "Cortes", href: "/cortes" },
      { label: "Notícias", href: "/noticias" },
    ],
  },
  {
    titulo: "Ouça em",
    links: [
      { label: "YouTube", href: "https://youtube.com", external: true },
      { label: "Spotify", href: "https://open.spotify.com", external: true },
      {
        label: "Apple Podcasts",
        href: "https://podcasts.apple.com",
        external: true,
      },
    ],
  },
  {
    titulo: "Contato",
    links: [
      { label: "Fale conosco", href: "/contato" },
      { label: "Sugerir pauta", href: "/contato#pauta" },
      { label: "Parcerias e comercial", href: "/contato#comercial" },
      { label: "Reportar erro", href: "/contato#erro" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t-4 border-brand bg-surface-dark text-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        {/* Parte superior: Logo + 4 colunas + Redes Sociais */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          {/* Logo pequena com hover roxo */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              aria-label="Voltar para o início - Portal MD3"
              className="group inline-block"
            >
              <svg
                viewBox="0 0 37 37"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-11 w-11 text-zinc-50 transition-colors duration-200 group-hover:text-brand"
                aria-hidden="true"
              >
                {/* Moldura chanfrada */}
                <path
                  d="M3.33008 8.50996L8.51008 3.32996H33.6701V25.53L25.5301 33.67H3.33008V8.50996Z"
                  fill="black"
                  stroke="currentColor"
                  strokeWidth="2.53125"
                />
                {/* Triângulo do canto */}
                <path
                  d="M34.7801 28.86V34.78H28.8601L34.7801 28.86Z"
                  fill="currentColor"
                />
                {/* M */}
                <path
                  d="M9.25 17.39V10.73L11.1 8.88L13.5975 12.58L16.095 8.88H17.945V17.39H15.725V12.58L13.9675 15.17H13.2275L11.47 12.58V17.39H9.25Z"
                  fill="currentColor"
                />
                {/* D */}
                <path
                  d="M19.6101 8.88H23.3101C26.2701 8.88 27.7501 10.545 27.7501 13.135C27.7501 15.725 26.2701 17.39 23.3101 17.39H19.6101V8.88ZM21.8301 10.915V15.355H23.1251C24.7901 15.355 25.5301 14.43 25.5301 13.135C25.5301 11.84 24.7901 10.915 23.1251 10.915H21.8301Z"
                  fillRule="evenodd"
                  clipRule="evenodd"
                  fill="currentColor"
                />
                {/* 3 */}
                <path
                  d="M11.0999 19.61H17.2049L16.8349 21.09L14.2449 23.68C15.9099 24.05 16.8349 25.16 16.6499 26.64C16.4649 28.49 14.7999 29.6 12.5799 29.6C10.9149 29.6 9.61988 28.86 8.87988 27.75L10.3599 26.27C10.9149 27.195 11.6549 27.565 12.7649 27.565C13.8749 27.565 14.6149 27.01 14.6149 26.085C14.6149 25.16 13.8749 24.605 12.5799 24.605H11.6549L11.4699 23.495L14.0599 21.275H10.7299L11.0999 19.61Z"
                  fill="currentColor"
                />
                {/* Raio */}
                <path
                  d="M21.645 19.425H25.9L22.755 23.31H25.9L17.575 29.6L20.72 24.605H17.575L21.645 19.425Z"
                  fill="currentColor"
                />
              </svg>
            </Link>
          </div>

          {/* 4 colunas de navegação */}
          {colunasFooter.map((coluna) => (
            <nav key={coluna.titulo} aria-label={coluna.titulo}>
              <h3 className="mb-3 text-xs font-semibold text-zinc-50">
                {coluna.titulo}
              </h3>
              <ul className="space-y-2.5 text-xs text-muted">
                {coluna.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-zinc-50"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-zinc-50"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Redes Sociais */}
          <div className="col-span-2 flex items-start gap-4 md:col-span-1 md:justify-end">
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-zinc-50 transition-colors hover:text-brand"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-zinc-50 transition-colors hover:text-brand"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>

            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-zinc-50 transition-colors hover:text-brand"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
              </svg>
            </a>

            <a
              href="https://twitch.tv"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitch"
              className="text-zinc-50 transition-colors hover:text-brand"
            >
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M4.2 2 2 5.7v14.8h5.2V23l3-2.5h3.8l7-7V2H4.2Zm14.8 10.6-3 3h-4.7l-2.6 2.2v-2.2H5.8V4h13.2v8.6ZM15 6.8h-1.8v4.5H15V6.8Zm-4.5 0H8.7v4.5h1.8V6.8Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Faixa legal inferior */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-line-dark pt-6 text-[11px] text-muted md:flex-row">
          <p>
            © 2026 MD3 Portal. Projeto conceitual sem fins lucrativos
            desenvolvido para estudo e portfólio.
          </p>
          <p>Todos os direitos de marca pertencem ao MD3 Podcast.</p>
        </div>
      </div>
    </footer>
  );
}