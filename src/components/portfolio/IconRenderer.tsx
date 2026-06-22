import React from 'react';

interface IconRendererProps {
  name: string;
  className?: string;
}

export default async function IconRenderer({ name, className = "" }: IconRendererProps) {
  if (!name) return null;

  try {
    const prefix = name.substring(0, 2);
    let iconModule;

    switch (prefix) {
      case 'Fa':
        iconModule = await import('react-icons/fa');
        break;
      case 'Si':
        iconModule = await import('react-icons/si');
        break;
      case 'Md':
        iconModule = await import('react-icons/md');
        break;
      case 'Bi':
        iconModule = await import('react-icons/bi');
        break;
      case 'Bs':
        iconModule = await import('react-icons/bs');
        break;
      case 'Io':
        // Handle Io vs Io5
        if (name.startsWith('Io5')) {
          iconModule = await import('react-icons/io5');
        } else {
          iconModule = await import('react-icons/io');
        }
        break;
      case 'Tb':
        iconModule = await import('react-icons/tb');
        break;
      default:
        // Fallback for others, or just lucide-react if we use Lu
        if (name.startsWith('Lu')) {
          iconModule = await import('react-icons/lu');
        }
        break;
    }

    if (iconModule) {
      const IconComponent = (iconModule as any)[name];
      if (IconComponent) {
        return <IconComponent className={className} />;
      }
    }
    
    // If not found or unsupported prefix
    return <span className={`text-xs ${className}`}>{name}</span>;
  } catch (error) {
    console.error(`Failed to load icon: ${name}`, error);
    return null;
  }
}
