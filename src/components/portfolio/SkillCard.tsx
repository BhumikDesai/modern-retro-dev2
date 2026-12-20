
import type { skills } from "@/data/portfolio";
import { accentBg } from "./accents";
import { cn } from "@/lib/utils";

type Skill = (typeof skills)[number];

// Logo mapping for your actual portfolio skills
const skillLogos: Record<string, string> = {
  // Programming Languages
  "C": "c/c-original",
  "C++": "cplusplus/cplusplus-original",
  "Python": "python/python-original",
  "JavaScript": "javascript/javascript-original",
  "TypeScript": "typescript/typescript-original",

  // Frontend Development
  "HTML5": "html5/html5-original",
  "CSS3": "css3/css3-original",
  "React.js": "react/react-original",
  "Tailwind CSS": "tailwindcss/tailwindcss-original",
  "Vite": "vitejs/vitejs-original",
  "React Leaflet": "leaflet/leaflet-original",

  // Backend Development
  "Node.js": "nodejs/nodejs-original",
  "Express.js": "express/express-original",
  "Cloudinary": "cloudinary/cloudinary-original",
  "Multer": "nodejs/nodejs-original",

  // Databases
  "MongoDB": "mongodb/mongodb-original",
  "MongoDB Atlas": "mongodb/mongodb-original",
  "PostgreSQL": "postgresql/postgresql-original",

  // AI & Machine Learning
  "NumPy": "numpy/numpy-original",
  "Pandas": "pandas/pandas-original",

  // Tools & Cloud
  "Git": "git/git-original",
  "GitHub": "github/github-original",
  "Postman": "postman/postman-original",
  "VS Code": "vscode/vscode-original",
  "AWS": "amazonwebservices/amazonwebservices-original-wordmark",
  "Google Cloud": "googlecloud/googlecloud-original",
  "Vercel": "vercel/vercel-original",
  "Render": "render/render-original",
  "Railway": "railway/railway-original",
};

const getSkillLogo = (name: string) => {
  const logo = skillLogos[name];

  if (!logo) return null;

  return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${logo}.svg`;
};

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="brut brut-hover rounded-3xl bg-card p-6">
      <h3
        className={cn(
          "brut-sm display-italic inline-block rounded-lg px-3 py-1 text-xl",
          accentBg[skill.accent],
        )}
      >
        {skill.title}
      </h3>

      <ul className="mt-5 flex flex-wrap gap-3">
        {skill.items.map((item) => {
          const logo = getSkillLogo(item);

          return (
            <li
              key={item}
              className="brut-sm inline-flex items-center gap-2 rounded-full bg-card px-3 py-2 text-sm font-bold transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              {logo ? (
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-5 w-5 shrink-0 object-contain"
                />
              ) : (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[9px] font-black">
                  {item.slice(0, 2).toUpperCase()}
                </span>
              )}

              <span>{item}</span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
