import { create } from 'zustand';

const store = (set) => ({
    tasks: [
        {title: "TestTask1", state: "PLANNED"}, 
        {title: "TestTask2", state: "ONGOING"}, 
        {title: "TestTask3", state: "DONE"},
        {title: "TestTask4", state: "DONE"}
    ],
});

export const useStore = create(store);