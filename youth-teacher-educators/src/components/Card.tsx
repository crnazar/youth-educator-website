import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hoverable = true }) => {
  const Component = hoverable ? motion.div : 'div';
  const motionProps = hoverable
    ? {
        whileHover: { scale: 1.02 },
        transition: { duration: 0.2 },
      }
    : {};

  return (
    <Component className={`card ${className}`} {...motionProps}>
      {children}
    </Component>
  );
};

interface SectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, icon, className = '' }) => {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        {icon && <div className="text-primary-600">{icon}</div>}
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      </div>
      {children}
    </div>
  );
};
