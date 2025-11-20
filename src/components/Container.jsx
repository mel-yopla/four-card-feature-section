import { Card } from "./Card";

import IconSupervisor from "../assets/images/icon-supervisor.svg";
import IconCalculator from "../assets/images/icon-calculator.svg";
import IconKarma from "../assets/images/icon-karma.svg";
import IconTeamBuilder from "../assets/images/icon-team-builder.svg";

function Container() {
  const services = [
    {
      id: 1,
      title: "Supervisor",
      description: "Monitors activity to identify project roadblocks",
      img: IconSupervisor,
      color: "bg-Cyan",
    },
    {
      id: 2,
      title: "Team Builder",
      description:
        "Scans our talent network to create the optimal team for your project",
      img: IconTeamBuilder,
      color: "bg-Red",
    },
    {
      id: 3,
      title: "Karma",
      description: "Regularly evaluates our talent to ensure quality",
      img: IconKarma,
      color: "bg-Orange",
    },
    {
      id: 4,
      title: "Calculator",
      description:
        "Uses data from past projects to provide better delivery estimates",
      img: IconCalculator,
      color: "bg-Blue",
    },
  ];

  // Con el spread operator, me clono una posición del array de objetos
  return (
    <section className="flex  flex-col gap-6 xl:flex-row xl:items-center xl:gap[30px]">
      <Card {...services[0]} />
      <div className="flex flex-col gap-6 xl:gap[30px]">
        <Card {...services[1]} />
        <Card {...services[2]} />
      </div>
      <Card {...services[3]} />
    </section>
  );
}

export { Container };

// 1ra opción de realizar el return
/*   return (
        <section>
          {services.map(({ id, title, description }) => {
            return <Card key={id} title={title} description={description} />;
          })}
        </section>
      ); */

// 2da opcion de realizar el return
/*   
  return (
    <section>
      {services.map((service) => {
        return <Card key={service.id} {...service} />;
      })}
    </section>
  ); */

// 3ra forma de hacerlo, usando el spread operator, en un objeto, solo cuando tienen el mismo nombre que la prop y el objeto
// Forma de trabajar cuando se trae info del backend
// Me srive para el diseño de dispositivos móviles, pero ya no me funciona cuando el dispositivo es una laptop o un pc.
/*   return (
    <section className="flex  flex-col gap-6">
      {services.map((service) => (
        <Card key={service.id} color={service.color} {...service} />
      ))}
    </section>
  );
} */
