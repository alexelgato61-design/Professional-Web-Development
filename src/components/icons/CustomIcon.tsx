interface CustomIconProps {
  name: string;
  className?: string;
}

export default function CustomIcon({ name, className = "w-18 h-18" }: CustomIconProps) {
  return (
    <div className={`${className} mx-auto`}>
      <img 
        src={`/icons/${name}.svg`} 
        alt={name}
        className="w-full h-full object-contain filter brightness-0 invert"
      />
    </div>
  );
}