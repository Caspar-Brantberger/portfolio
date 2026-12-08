export type ProjectStatus =
    | 'Completed'
    | 'MVP'
    | 'In progress'
    | 'On hold'

export interface Project {
    id: string
    title: string
    description: string
    category: string
    technologies: string[]
    features: string[]
    status: ProjectStatus
    githubUrl: string
    images?: string[]
    liveUrl?: string
    featured: boolean
}