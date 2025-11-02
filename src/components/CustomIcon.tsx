import React from 'react';

interface CustomIconProps {
  name: string;
  className?: string;
  width?: number;
  height?: number;
}

const CustomIcon: React.FC<CustomIconProps> = ({ 
  name, 
  className = "w-8 h-8", 
  width = 32, 
  height = 32 
}) => {
  return (
    <img
      src={`/icons/${name}.svg`}
      alt={name}
      className={className}
      width={width}
      height={height}
    />
  );
};

export default CustomIcon;