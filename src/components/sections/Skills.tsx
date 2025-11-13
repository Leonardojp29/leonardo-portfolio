'use client';

import { motion } from 'framer-motion';
import Card from '@/components/ui/Card';
import { skills } from '@/data/profile';

export default function Skills() {
  const skillCategories = {
    backend: { title: 'Backend Development', color: 'text-green-600' },
    frontend: { title: 'Frontend Development', color: 'text-blue-600' },
    database: { title: 'Bases de Datos', color: 'text-purple-600' },
    cloud: { title: 'Cloud & Infrastructure', color: 'text-orange-600' },
    devops: { title: 'DevOps & Tools', color: 'text-red-600' },
    other: { title: 'Otras Tecnologías', color: 'text-gray-600' }
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const getSkillLevelText = (level: number) => {
    const levels = {
      1: 'Básico',
      2: 'Intermedio',
      3: 'Avanzado',
      4: 'Experto',
      5: 'Maestría'
    };
    return levels[level as keyof typeof levels];
  };

  const getSkillLevelColor = (level: number) => {
    const colors = {
      1: 'bg-gray-400',
      2: 'bg-yellow-400',
      3: 'bg-blue-400',
      4: 'bg-green-400',
      5: 'bg-purple-400'
    };
    return colors[level as keyof typeof colors];
  };

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Habilidades Técnicas
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Mi stack tecnológico y nivel de experiencia en cada área
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(groupedSkills).map(([category, categorySkills], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover>
                <h3 className={`text-xl font-bold mb-6 ${skillCategories[category as keyof typeof skillCategories]?.color || 'text-gray-600'}`}>
                  {skillCategories[category as keyof typeof skillCategories]?.title || category}
                </h3>
                
                <div className="space-y-4">
                  {categorySkills.map((skill, idx) => (
                    <div key={idx} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{skill.icon}</span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {getSkillLevelText(skill.level)}
                        </span>
                      </div>
                      
                      {/* Skill Level Bar */}
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${(skill.level / 5) * 100}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + idx * 0.05 }}
                          viewport={{ once: true }}
                          className={`h-2 rounded-full ${getSkillLevelColor(skill.level)} transition-all duration-300 group-hover:shadow-lg`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}