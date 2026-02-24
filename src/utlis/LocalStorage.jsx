
const employees = [
  {
    id: 1,
    firstname: "Ali",
    email: "e@e.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      complete: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        complete: false,
        newtask: false,
        failed: false,
        tittle: "Update Dashboard UI",
        discription: "Improve layout and spacing of dashboard cards",
        date: "2026-02-17",
        catagories: "Design"
      },
      {
        active: false,
        newTask: true,
        complete: false,
        newtask: true,
        failed: false,
        tittle: "Fix Login Bug",
        discription: "Resolve authentication issue on login",
        date: "2026-02-18",
        catagories: "Development"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        newtask: false,
        failed: false,
        tittle: "Create Navbar",
        discription: "Build responsive navigation bar",
        date: "2026-02-15",
        catagories: "Development"
      }
    ]
  },
  {
    id: 2,
    firstname: "Sara",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      complete: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        complete: false,
        newtask: false,
        failed: false,
        tittle: "Write API Docs",
        discription: "Document endpoints and responses",
        date: "2026-02-17",
        catagories: "Documentation"
      },
      {
        active: false,
        newTask: false,
        complete: false,
        newtask: false,
        failed: true,
        tittle: "Optimize Queries",
        discription: "Improve database query performance",
        date: "2026-02-14",
        catagories: "Database"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        newtask: false,
        failed: false,
        tittle: "Setup Tailwind",
        discription: "Configure Tailwind CSS project",
        date: "2026-02-10",
        catagories: "Development"
      },
      {
        active: false,
        newTask: true,
        complete: false,
        newtask: true,
        failed: false,
        tittle: "Create Modal",
        discription: "Design reusable modal component",
        date: "2026-02-19",
        catagories: "UI"
      }
    ]
  },
  {
    id: 3,
    firstname: "Ahmed",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      complete: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        complete: false,
        newtask: false,
        failed: false,
        tittle: "Test Components",
        discription: "Perform UI component testing",
        date: "2026-02-17",
        catagories: "Testing"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        newtask: false,
        failed: false,
        tittle: "Fix Card Layout",
        discription: "Correct flexbox alignment issue",
        date: "2026-02-12",
        catagories: "Development"
      },
      {
        active: false,
        newTask: true,
        complete: false,
        newtask: true,
        failed: false,
        tittle: "Add Animations",
        discription: "Integrate smooth UI transitions",
        date: "2026-02-20",
        catagories: "Design"
      }
    ]
  },
  {
    id: 4,
    firstname: "Zainab",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      complete: 2,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        complete: false,
        newtask: false,
        failed: false,
        tittle: "Create Settings Page",
        discription: "Build user preferences UI",
        date: "2026-02-17",
        catagories: "Development"
      },
      {
        active: false,
        newTask: false,
        complete: false,
        newtask: false,
        failed: true,
        tittle: "Refactor Code",
        discription: "Improve code readability",
        date: "2026-02-11",
        catagories: "Development"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        newtask: false,
        failed: false,
        tittle: "Responsive Fixes",
        discription: "Adjust layout for mobile screens",
        date: "2026-02-09",
        catagories: "UI"
      },
      {
        active: false,
        newTask: true,
        complete: false,
        newtask: true,
        failed: false,
        tittle: "Dark Mode",
        discription: "Implement dark theme toggle",
        date: "2026-02-22",
        catagories: "Design"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        newtask: false,
        failed: false,
        tittle: "Button Styles",
        discription: "Standardize button design",
        date: "2026-02-08",
        catagories: "UI"
      }
    ]
  },
  {
    id: 5,
    firstname: "Usman",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      complete: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        complete: false,
        newtask: false,
        failed: false,
        tittle: "Deploy App",
        discription: "Push latest build to production",
        date: "2026-02-17",
        catagories: "Deployment"
      },
      {
        active: false,
        newTask: false,
        complete: true,
        newtask: false,
        failed: false,
        tittle: "Bug Fixes",
        discription: "Resolve reported UI glitches",
        date: "2026-02-13",
        catagories: "Maintenance"
      },
      {
        active: false,
        newTask: true,
        complete: false,
        newtask: true,
        failed: false,
        tittle: "Performance Check",
        discription: "Analyze app speed issues",
        date: "2026-02-21",
        catagories: "Testing"
      }
    ]
  }
];


const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

 export const setLocalStorage = ()=>{
localStorage.setItem("employees",JSON.stringify(employees))
localStorage.setItem("admin",JSON.stringify(admin))
 } 
 export const getLocalStorage = ()=>{
const employees = JSON.parse(localStorage.getItem("employees"))
const admin = JSON.parse(localStorage.getItem("admin"))

 return {employees,admin}
 }
