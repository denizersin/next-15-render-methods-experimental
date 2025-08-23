

//moxk api

export async function wait(ms: number) {
    await new Promise((resolve) => setTimeout(resolve, ms));
}

type GetUserByIdQuery = {
    id: string;
    wait?: number;
}

type GetUsersQuery = {
    wait?: number;
    page?: number;
}

export const getUsers = async (query: GetUsersQuery = {}) => {
    console.log("getting users");
    const t1 = performance.now();
    const { wait = 0, page = 1 } = query;
    if (wait) {
        await new Promise((resolve) => setTimeout(resolve, wait));
    }
    const response = await fetch(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=10`);
    const data = await response.json();
    const t2 = performance.now();
    console.log(`Time taken to get users: ${t2 - t1} milliseconds`);
    return data;
};

//get userByID

export const getUserById = async (query: GetUserByIdQuery) => {
    const t1 = performance.now();
    const { id, wait = 0 } = query;
    console.log("getting user by id", id);
    if (wait) {
        await new Promise((resolve) => setTimeout(resolve, wait));
    }
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const data = await response.json();
    const t2 = performance.now();
    console.log(`Time taken to get user by id: ${t2 - t1} milliseconds`);
    return {
        id: data.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        website: data.website,
    }
}

type GetUserPostsQuery = {
    id: string;
    wait?: number;
}

// fetch('https://jsonplaceholder.typicode.com/posts?userId=1')
export const getUserPosts = async (query: GetUserPostsQuery) => {
    console.log("getting user posts");
    const t1 = performance.now();
    const { id, wait = 0 } = query;
    if (wait) {
        await new Promise((resolve) => setTimeout(resolve, wait));
    }
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
    const data = await response.json();
    const t2 = performance.now();
    console.log(`Time taken to get user posts: ${t2 - t1} milliseconds`);
    return data;
}
export const getTime = async () => {
    console.log('getting time')
    const t1 = performance.now();
    await wait(3000)
    const t2 = performance.now();
    console.log(`Time taken to get time: ${t2 - t1} milliseconds`);
    return new Date().toISOString();
}

export const getConstant = async () => {
    console.log('getting constant')
    const t1 = performance.now();
    await wait(1000)
    const t2 = performance.now();
    console.log(`Time taken to get constant: ${t2 - t1} milliseconds`);
    return 'constant';
}

export const getRandom = async () => {
    console.log('getting random')
    const t1 = performance.now();
    await wait(1000)
    const t2 = performance.now();
    console.log(`Time taken to get random: ${t2 - t1} milliseconds`);
    return Math.random();
}



export const isServer = () => {
    return typeof window === "undefined" ? "server" : "client";
}



// lib/renderEnv.ts
export type RenderEnv = "server-ssr" | "server-ssg" | "client";

export function detectRenderEnv(): RenderEnv {
    if (typeof window === "undefined") {
        // server tarafı
        if (process.env.NEXT_PHASE === "phase-production-build") {
            return "server-ssg"; // build time (SSG)
        }
        return "server-ssr"; // runtime (SSR veya ISR)
    }
    return "client";
}