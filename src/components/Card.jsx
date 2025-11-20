function Card({ title, description, img, color }) {
  return (
    <div className="shadow-[0_15px_30px_-11px_rgba(131,166,210,0.5)] rounded-sm p-6 h-[222px] relative overflow-hidden xl:w-[350px]">
      <div className={`${color} h-1 w-full absolute top-0 left-0`}></div>
      <h2 className="font-semibold text-[20px]"> {title}</h2>
      <p className="text-Grey-400 text-[13px] xl:text-[14px]">{description}</p>
      <img className="absolute bottom-6 right-6" src={img} alt="icon" />
    </div>
  );
}

export { Card };

// Esta podría ser una solución, pero el detalle del borde, el radio es un poco oblicua, y con esto está todo cuadrado
//  <div className="shadow-[0_15px_30px_-11px_rgba(131,166,210,0.5)] rounded-sm p-6 h-[222px] border-4 border-transparent border-t-Cyan"></div>

// Otra solución para mejorar el border top
/*    <div className="shadow-[0_15px_30px_-11px_rgba(131,166,210,0.5)] rounded-sm p-6 h-[222px] relative overflow-hidden">
      <div className="bg-Cyan h-1 w-full absolute top-0 left-0"></div> */
