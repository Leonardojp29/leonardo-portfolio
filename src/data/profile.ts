import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Grupo La República Publicaciones',
    position: 'Desarrollador Web',
    location: 'Lima, Perú',
    type: 'Híbrido · Jornada completa',
    startDate: '2025-09',
    endDate: 'Actualidad',
    duration: '3 meses',
    description: 'Desarrollo Backend en equipo de sistemas digitales para portales y CMS interno.',
    responsibilities: [
      'Desarrollo y mantenimiento del CMS interno y módulos del backoffice',
      'Creación e integración de APIs RESTful con servicios internos y externos',
      'Colaboración con equipos frontend y áreas editoriales para nuevas funcionalidades',
      'Implementación de mejoras en arquitectura backend y ciclo completo de desarrollo'
    ],
    technologies: ['PHP', 'Laravel 10+', 'JavaScript', 'Vue.js', 'jQuery', 'MySQL', 'MongoDB', 'Git', 'GitLab', 'Docker'],
    logo: '/logos/la-republica.png'
  },
  {
    id: '2',
    company: 'Promotick Latam',
    position: 'Asistente de Infraestructura TI',
    location: 'Lima, Perú',
    type: 'Presencial · Jornada completa',
    startDate: '2024-10',
    endDate: '2025-09',
    duration: '1 año',
    description: 'Administración de infraestructura cloud en AWS y gestión de entornos críticos de producción.',
    responsibilities: [
      'Administración de servidores Linux en AWS EC2: configuración, despliegue y mantenimiento',
      'Monitoreo de infraestructura con AWS CloudWatch para alta disponibilidad',
      'Gestión de accesos y políticas con IAM aplicando buenas prácticas de seguridad',
      'Resolución de incidentes críticos mediante análisis de logs y procesos',
      'Manejo de S3 para respaldos y almacenamiento seguro en la nube',
      'Administración de bases de datos PostgreSQL en producción',
      'Implementación de controles de seguridad bajo ISO/IEC 27001',
      'Gestión avanzada de Office 365 y administración de Freshdesk'
    ],
    technologies: ['AWS', 'EC2', 'CloudWatch', 'IAM', 'S3', 'PostgreSQL', 'Linux', 'Office 365', 'Freshdesk', 'ISO 27001'],
    logo: '/logos/promotick.png'
  }
];

export const skills = [
  // Backend
  { name: 'PHP', category: 'backend' as const, level: 5, icon: '🐘' },
  { name: 'Laravel', category: 'backend' as const, level: 5, icon: '🔴' },
  { name: 'JavaScript', category: 'backend' as const, level: 4, icon: '💛' },
  { name: 'Node.js', category: 'backend' as const, level: 3, icon: '💚' },
  
  // Frontend
  { name: 'Vue.js', category: 'frontend' as const, level: 4, icon: '💚' },
  { name: 'jQuery', category: 'frontend' as const, level: 4, icon: '💙' },
  { name: 'HTML5', category: 'frontend' as const, level: 4, icon: '🧡' },
  { name: 'CSS3', category: 'frontend' as const, level: 3, icon: '💙' },
  
  // Databases
  { name: 'MySQL', category: 'database' as const, level: 5, icon: '🐬' },
  { name: 'PostgreSQL', category: 'database' as const, level: 4, icon: '🐘' },
  { name: 'MongoDB', category: 'database' as const, level: 4, icon: '🍃' },
  
  // Cloud & DevOps
  { name: 'AWS', category: 'cloud' as const, level: 4, icon: '☁️' },
  { name: 'Docker', category: 'devops' as const, level: 4, icon: '🐳' },
  { name: 'Git', category: 'devops' as const, level: 5, icon: '📚' },
  { name: 'GitLab', category: 'devops' as const, level: 4, icon: '🦊' },
  { name: 'Linux', category: 'devops' as const, level: 4, icon: '🐧' }
];