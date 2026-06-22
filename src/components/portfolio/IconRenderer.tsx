import React from 'react';

interface IconRendererProps {
  name: string;
  className?: string;
}

export default async function IconRenderer({ name, className = "" }: IconRendererProps) {
  if (!name) return null;

  try {
    // Extract the prefix, which is usually the lowercase of the first 2 or 3 letters
    // E.g., FaReact -> fa, VscCode -> vsc, Io5Icons -> io5
    let prefix = name.substring(0, 2).toLowerCase();
    if (name.startsWith('Vsc')) prefix = 'vsc';
    if (name.startsWith('Io5')) prefix = 'io5';
    if (name.startsWith('Fa6')) prefix = 'fa6';
    if (name.startsWith('Hi2')) prefix = 'hi2';
    if (name.startsWith('Tb')) prefix = 'tb';

    let iconModule;

    switch (prefix) {
      case 'fa':
        iconModule = await import('react-icons/fa');
        break;
      case 'fa6':
        iconModule = await import('react-icons/fa6');
        break;
      case 'si':
        iconModule = await import('react-icons/si');
        break;
      case 'md':
        iconModule = await import('react-icons/md');
        break;
      case 'bi':
        iconModule = await import('react-icons/bi');
        break;
      case 'bs':
        iconModule = await import('react-icons/bs');
        break;
      case 'ri':
        iconModule = await import('react-icons/ri');
        break;
      case 'pi':
        iconModule = await import('react-icons/pi');
        break;
      case 'vsc':
        iconModule = await import('react-icons/vsc');
        break;
      case 'im':
        iconModule = await import('react-icons/im');
        break;
      case 'io':
        iconModule = await import('react-icons/io');
        break;
      case 'io5':
        iconModule = await import('react-icons/io5');
        break;
      case 'tb':
        iconModule = await import('react-icons/tb');
        break;
      case 'lu':
        iconModule = await import('react-icons/lu');
        break;
      default:
        // Try exact match or fallback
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
