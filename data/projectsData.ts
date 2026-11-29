interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Shekinah Cloud Mission "Школа Духа"',
    description: `«Ибо никто не может положить другого основания, кроме положенного, которое есть Иисус Христос» (1 Кор. 3:11)
    Миссия «Шехина» Казахстан. Основанная на учении Иисуса Христа и школы Берта Кленденнена «The School of Christ International». Все серии уроков — конспекты, видео, аудио.


`,
    imgSrc: '/static/images/sock.jpg',
    href: 'https://citadel-school.pages.dev',
  },
  {
    title: 'ЦИТАДЕЛЬ ДУХА',
    description: `Где Божественное присутствие встречается с технологиями будущего.
    Цифровая архитектура на фундаменте вечных истин
    Глобальная миссия по распространению цифрового света.
    Мы строим отказоустойчивые облачные системы, служащие вечным истинам.`,
    imgSrc: '/static/images/Cross.jpeg',
    href: 'https://citadel-spirit.pages.dev',
  },
]

export default projectsData
