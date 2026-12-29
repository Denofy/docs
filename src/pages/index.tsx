/** The first page: search, the ways in, and every page of the documentation on a card. */
import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import SearchBar from "@theme/SearchBar";
import Icon from "../components/Icon";
import { BUILD, MANUAL, START, pathOf, type Group } from "../nav";

const picture = (name: string): string => require(`../../docs/images/${name}.webp`).default;

const FACTS: [number: string, text: string, to: string][] = [
  ["15 min", "to a forum of your own", "/guide/install"],
  ["3", "databases to choose from", "/reference/settings#database"],
  ["8", "forums you can move from", "/reference/import"],
  ["5", "extensions included", "/admin/extending#extensions-that-come-along"],
];

function Card({ title, color, image, text, entries }: Group) {
  return (
    <section className={`card-group is-${color}`}>
      <header>
        <img className="only-light" src={picture(image)} alt="" width="1920" height="1200" loading="lazy" />
        <img className="only-dark" src={picture(`${image}-dark`)} alt="" width="1920" height="1200" loading="lazy" />
        <div><h3>{title}</h3><p>{text}</p></div>
      </header>
      <ul>{entries.map(([id, label, icon]) => <li key={id}><Link to={pathOf(id)}><Icon name={icon} />{label}</Link></li>)}</ul>
    </section>
  );
}

function Part({ title, more, groups }: { title: string; more: [string, string]; groups: Group[] }) {
  return (
    <section className="home-part">
      <div className="home-head"><h2>{title}</h2><Link to={more[1]}>{more[0]} <span aria-hidden="true">→</span></Link></div>
      <div className="home-cards">{groups.map((g) => <Card key={g.title} {...g} />)}</div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout title="Documentation" description="Install Denofy, run your forum, write your own plugins and design your own themes.">
      <main className="home">
        <div className="home-hero">
          <img src="/img/icon.svg" alt="" width="72" height="72" />
          <h1>Welcome to the <em>Denofy Docs</em></h1>
          <p>Install it, run it, and make it your own. Everything in one place.</p>
          <div className="home-search"><SearchBar /></div>
          <div className="home-buttons">
            <Link className="button button--primary button--lg" to="/guide/install">Install Denofy</Link>
            <Link className="button button--lg" to="/reference/manual">Manual</Link>
            <Link className="button button--lg" to="/guide/plugin">Create a plugin</Link>
          </div>
          <ul className="home-facts">{FACTS.map(([n, text, to]) => <li key={text}><Link to={to}><strong>{n}</strong>{text}</Link></li>)}</ul>
          <p className="home-beta">Denofy is in beta. Try it out, but don't rely on it alone yet. <Link to="https://github.com/Denofy/Denofy/blob/main/ROADMAP.md">What is missing for 1.0</Link></p>
        </div>
        <Part title="Use and run a forum" more={["Whole manual", "/reference/manual"]} groups={[...START, ...MANUAL]} />
        <Part title="Build for Denofy" more={["Plugin reference", "/reference/extensions"]} groups={BUILD} />
      </main>
    </Layout>
  );
}
