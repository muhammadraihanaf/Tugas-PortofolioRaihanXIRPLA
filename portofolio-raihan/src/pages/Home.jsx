import Hero from "../components/Hero";
import SkillCard from "../components/SkillCard";
export default function Home(){
    return (
     <>
     <Hero />

     <section id="skill" classname="section">
        <h2>Keahlian saya</h2>
        <div classname="grid">
        <SkillCard title="HTML & CSS" desc="Membuat tampilan website modern" icon="⌚"/>
        <SkillCard title="Javascript" desc="Logika dan interaksi web dengan user" icon="🔬"/>
        <SkillCard title="React" desc="Single Page Application" icon="🛡️"/>
        <SkillCard title="Laravel" desc="Backend & API" icon="🔑"/>
        
        </div>
        </section>
        </>

    );
}