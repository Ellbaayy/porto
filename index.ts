export interface NavLink {
  href: string
  label: string
}

export interface Skill {
  icon: string
  name: string
  description: string
  percent: number
}

export interface Project {
  tag: string
  title: string
  description: string
  placeholder: string
}

export interface NeuralBar {
  label: string
  percent: number
}
