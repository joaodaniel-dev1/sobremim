import visao from './content/visao.html?raw'
import ufmg from './content/ufmg.html?raw'
import areas from './content/areas.html?raw'
import faculdev from './content/faculdev.html?raw'
import metodo from './content/metodo.html?raw'
import calendario from './content/calendario.html?raw'
import projeto from './content/projeto.html?raw'
import rotina from './content/rotina.html?raw'
import metas from './content/metas.html?raw'
import materiais from './content/materiais.html?raw'

export const home = visao
export const pages = [
  { path: 'ufmg', label: 'Grade', html: ufmg },
  { path: 'areas', label: 'Áreas', html: areas },
  { path: 'faculdev', label: 'Faculdev', html: faculdev },
  { path: 'metodo', label: 'Método', html: metodo },
  { path: 'calendario', label: 'Calendário', html: calendario },
  { path: 'projeto', label: 'Projeto', html: projeto },
  { path: 'rotina', label: 'Rotina', html: rotina },
  { path: 'metas', label: 'Metas', html: metas },
  { path: 'materiais', label: 'Materiais', html: materiais },
]
