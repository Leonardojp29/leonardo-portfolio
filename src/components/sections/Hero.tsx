'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-blue-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-full text-blue-800 dark:text-blue-200 text-sm font-medium mb-6"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Disponible para nuevos proyectos
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6"
            >
              Desarrollador
              <span className="text-blue-600 dark:text-blue-400"> Backend</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
            >
              Especialista en desarrollo backend con experiencia en{' '}
              <span className="font-semibold text-gray-900 dark:text-white">PHP/Laravel</span>,{' '}
              <span className="font-semibold text-gray-900 dark:text-white">AWS</span> e{' '}
              <span className="font-semibold text-gray-900 dark:text-white">infraestructura cloud</span>. 
              Creando soluciones robustas y escalables.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-8"
            >
              <MapPin className="w-5 h-5" />
              <span>Lima, Perú</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button size="lg" href="mailto:leojuradop@gmail.com">
                <Mail className="w-5 h-5 mr-2" />
                Contáctame
              </Button>
              <Button variant="outline" size="lg" href="/documents/leonardo-jurado-cv.pdf">
                <Download className="w-5 h-5 mr-2" />
                Descargar CV
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-6"
            >
              <a
                href="https://github.com/Leonardojp29"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/leonardojuradop"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:leojuradop@gmail.com"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </motion.div>

          {/* Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-3xl opacity-20"></div>
              <div className="relative w-full h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-1">
                <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                  {/* Aquí puedes usar tu foto personal */}
                  <img 
                    src="/images/profile/leonardo-avatar.jpg" 
                    alt="Leonardo Jurado - Desarrollador Backend"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback al emoji si no encuentra la imagen
                      const target = e.currentTarget;
                      const fallback = target.nextElementSibling as HTMLElement;
                      target.style.display = 'none';
                      if (fallback) {
                        fallback.style.display = 'flex';
                      }
                    }}
                  />
                  {/* Fallback emoji */}
                  <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-6xl" style={{display: 'none'}}>
                    👨‍💻
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}