import type { Category } from '../core/models/Category';

const colors = ['bg-kblue', 'bg-kgreen', 'bg-klavender'];

const baseCategories: Omit<Category, 'colorClass'>[] = [
  {
    id: 'opinions',
    title: 'Artículos de Opinión',
    summary: '(1) Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    content: 'Este es el desarrollo largo del artículo de opinión. Aquí podríamos incrustar Markdown parseado crudo, etiquetas HTML, o imágenes si estuviera integrado con un headless CMS real como Strapi o Sanity. En este espacio, la idea es leer tranquilamente sin el borde restrictivo de un cuadrado 3D. El cambio de Layout aporta limpieza.',
  },
  {
    id: 'programming',
    title: 'Proyectos de Programación',
    summary: '(2) Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
    content: 'El código fuente de todos mis proyectos, detallado aquí bloque a bloque. Podría tener snippets de colores. Toda esta información surge gracias al morphing que el componente Ghost realiza al tocar suelo de su bloque padre correspondiente.\n\n```json\n{\n  "status": "success",\n  "message": "Expansión lograda."\n}\n```',
  },
  {
    id: 'music',
    title: 'Creaciones Musicales',
    summary: '(3) Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.',
    content: 'Un reproductor de audio, notas de grabación de la última Jam Session, o letras de canciones. En este espacio hay total libertad para el scroll vertical que no sería posible limitar a un simple post-it estético de 300px.',
  },
  {
    id: 'hardware',
    title: 'Trasteo de Hardware',
    summary: '(4) Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    content: 'Fotos enormes de placas base, soldaduras defectuosas, prototipos con Arduino que casi queman mi mesa... Esta sección es una oda al cacharreo puro, detallando el proceso de error -> frustración -> solución que suele implicar meter la mano en componentes eléctricos.',
  },
  {
    id: 'misc',
    title: 'Miscelánea',
    summary: '(5) Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    content: 'El cajón desastre. Cosas que no encajan en ningún otro lado. Anécdotas, recetas de cocina, opiniones sobre películas malas, todo vale en esta última categoría residual.',
  }
];

export const categories: Category[] = baseCategories.map((cat, index) => ({
  ...cat,
  colorClass: colors[index % colors.length]
}));
