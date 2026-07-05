import styles from "./ExperienceStyles.module.css";
import ExperienceCard from "./ExperienceCard/ExperienceCard";
import SectionTitle from "../../SectionTitle/SectionTitle";
function Experience() {
  return (
    <section id="experience" className={styles.container}>
      <SectionTitle title="Reviews" />
      <div className={styles.timeline}>
        <ExperienceCard
          title="Supergirl"
          company="***"
          date="26th June 2026"
          responsibilities={[]}
        />
      </div>
    </section>
  );
}

export default Experience;
