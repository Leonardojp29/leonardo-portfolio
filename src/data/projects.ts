import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'CMS & Backoffice System',
    description: 'Sistema de gestión de contenidos interno para portales de noticias con módulos de administración.',
    longDescription: 'Desarrollo completo de un CMS robusto para la gestión de contenidos editoriales, incluyendo módulos de backoffice para administración de usuarios, contenido y configuraciones del sistema.',
    technologies: ['Laravel', 'PHP', 'Vue.js', 'MySQL', 'Redis', 'Docker'],
    featured: true,
    category: 'backend',
    imageUrl: '/projects/cms-system.png'
  },
  {
    id: '2',
    title: 'REST API Integration Platform',
    description: 'Plataforma de integración de APIs RESTful para conectar servicios internos y externos.',
    longDescription: 'Diseño e implementación de una plataforma de integración que permite la comunicación fluida entre diferentes servicios, con autenticación robusta y manejo de errores.',
    technologies: ['PHP', 'Laravel', 'API REST', 'JWT', 'Swagger', 'Postman'],
    featured: true,
    category: 'backend',
    imageUrl: '/projects/api-platform.png'
  },
  {
    id: '3',
    title: 'AWS Cloud Infrastructure',
    description: 'Administración y optimización de infraestructura cloud en AWS para entornos críticos.',
    longDescription: 'Gestión completa de infraestructura en AWS incluyendo EC2, S3, RDS, CloudWatch y implementación de políticas de seguridad bajo estándares ISO 27001.',
    technologies: ['AWS', 'EC2', 'S3', 'CloudWatch', 'IAM', 'PostgreSQL', 'Linux'],
    featured: true,
    category: 'infrastructure',
    imageUrl: '/projects/aws-infrastructure.png'
  },
  {
    id: '4',
    title: 'Database Management System',
    description: 'Sistema de gestión y optimización de bases de datos MySQL y PostgreSQL.',
    longDescription: 'Administración avanzada de bases de datos con focus en rendimiento, backup automático y consultas optimizadas para aplicaciones de alta concurrencia.',
    technologies: ['MySQL', 'PostgreSQL', 'SQL', 'Performance Tuning', 'Backup Systems'],
    featured: false,
    category: 'backend',
    imageUrl: '/projects/database-management.png'
  },
  {
    id: '5',
    title: 'DevOps Automation Pipeline',
    description: 'Pipeline de CI/CD con Docker y GitLab para automatización de despliegues.',
    longDescription: 'Implementación de pipeline completo de integración y despliegue continuo utilizando GitLab CI/CD, Docker containers y automatización de testing.',
    technologies: ['GitLab CI/CD', 'Docker', 'Git', 'Bash Scripting', 'Testing'],
    featured: false,
    category: 'automation',
    imageUrl: '/projects/devops-pipeline.png'
  }
];