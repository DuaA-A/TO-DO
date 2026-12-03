// here we define the data structure for a task object 
// 
export interface Task {
    id: number; 
    title: string; 
    description?: string;
    done: boolean; 
    createdAt: Date; 
}