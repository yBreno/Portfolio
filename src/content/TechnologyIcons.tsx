import csharpLogo from "devicon/icons/csharp/csharp-original.svg";
import dotnetCoreLogo from "devicon/icons/dotnetcore/dotnetcore-original.svg";
import efCoreLogo from "devicon/icons/entityframeworkcore/entityframeworkcore-original.svg";
import nodeLogo from "devicon/icons/nodejs/nodejs-original.svg";
import expressLogo from "devicon/icons/express/express-original.svg";
import pythonLogo from "devicon/icons/python/python-original.svg";
import flaskLogo from "devicon/icons/flask/flask-original.svg";
import javascriptLogo from "devicon/icons/javascript/javascript-original.svg";
import typescriptLogo from "devicon/icons/typescript/typescript-original.svg";
import reactLogo from "devicon/icons/react/react-original.svg";
import viteLogo from "devicon/icons/vitejs/vitejs-original.svg";
import tailwindLogo from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import cssLogo from "devicon/icons/css3/css3-original.svg";
import htmlLogo from "devicon/icons/html5/html5-original.svg";
import bootstrapLogo from "devicon/icons/bootstrap/bootstrap-original.svg";
import sqlServerLogo from "devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg";
import sqliteLogo from "devicon/icons/sqlite/sqlite-original.svg";
import mySqlLogo from "devicon/icons/mysql/mysql-original.svg";
import mongoLogo from "devicon/icons/mongodb/mongodb-original.svg";
import firebaseLogo from "devicon/icons/firebase/firebase-original.svg";
import postgresLogo from "devicon/icons/postgresql/postgresql-original.svg";
import azureLogo from "devicon/icons/azure/azure-original.svg";
import dockerLogo from "devicon/icons/docker/docker-original.svg";
import gitLogo from "devicon/icons/git/git-original.svg";
import actionsLogo from "devicon/icons/githubactions/githubactions-original.svg";
import openApiLogo from "devicon/icons/swagger/swagger-original.svg";
import jwtLogo from "devicon/icons/jwt/jwt-original.svg";
import godotLogo from "devicon/icons/godot/godot-original.svg";
import mongooseLogo from "devicon/icons/mongoose/mongoose-original.svg";

const technologies = {
  csharp: ["C#", csharpLogo],
  aspnet: ["ASP.NET Core", dotnetCoreLogo],
  efcore: ["EF Core", efCoreLogo],
  nodejs: ["Node.js", nodeLogo],
  express: ["Express", expressLogo],
  python: ["Python", pythonLogo],
  flask: ["Flask", flaskLogo],
  javascript: ["JavaScript", javascriptLogo],
  typescript: ["TypeScript", typescriptLogo],
  react: ["React", reactLogo],
  vite: ["Vite", viteLogo],
  tailwind: ["Tailwind CSS", tailwindLogo],
  css: ["CSS", cssLogo],
  html: ["HTML", htmlLogo],
  bootstrap: ["Bootstrap", bootstrapLogo],
  sqlserver: ["SQL Server", sqlServerLogo],
  sqlite: ["SQLite", sqliteLogo],
  mysql: ["MySQL", mySqlLogo],
  mongo: ["MongoDB", mongoLogo],
  firebase: ["Firebase", firebaseLogo],
  postgresql: ["PostgreSQL", postgresLogo],
  azure: ["Azure", azureLogo],
  docker: ["Docker", dockerLogo],
  git: ["Git", gitLogo],
  actions: ["GitHub Actions", actionsLogo],
  swagger: ["OpenAPI", openApiLogo],
  jwt: ["JWT", jwtLogo],
  godot: ["Godot", godotLogo],
  mongoose: ["Mongoose", mongooseLogo],
} as const;

export type Technology = keyof typeof technologies;

export function TechnologyIcons({ items, className }: {
  items: readonly Technology[];
  className?: string;
}) {
  return (
    <ul className={`tech-icons ${className ?? ""}`}>
      {items.map((item) => {
        const [name, image] = technologies[item];
        return (
          <li key={item} data-tech={item}>
            <img src={image} alt="" width="28" height="28" loading="lazy" />
            <span>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
