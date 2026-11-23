export const siteConfig = {
  name: "Dipesh Sojitra",
  role: "Software Developer",
  location: "Ahmedabad, India",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dipeshdev.site",
  description:
    "Dipesh Sojitra is a Software Developer in Ahmedabad, India, building fast, reliable web products with React, Next.js, Node.js and PostgreSQL.",
  avatar: undefined as string | undefined, // TODO(owner): set path e.g. "/avatar.jpg" when photo exists
  links: [
    { name: "GitHub", href: "https://github.com/dipesh4036" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/dipesh-sojitra" },
    { name: "Email", href: "mailto:dipeshsojitra11@gmail.com" },
  ] as const,
};
