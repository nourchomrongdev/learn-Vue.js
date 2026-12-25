export interface Task {
    id: number
    title: string
    dueDate: string
    category: string
    priority: 'High' | 'Medium' | 'Low'
    completed: boolean
}