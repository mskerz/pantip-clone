"use server"

import { User } from "@/interface/user";

const prepareUser: User = {
    id: "6748989",
    name: "สมาชิกหมายเลข 6748989",
    avatar :"https://p.ptcdn.info/818/014/000/6748989_16762362510363_l.jpg",
    followers: 0,
    following: 0,
};

let loginUser: User | null = null;


export const authLogin = async (id: string) => {
    if (prepareUser.id === id) {
        loginUser = prepareUser;
        return loginUser;
    }
    throw new Error("Invalid user");
};


export const authLogout =  async () => {
    loginUser = null;
};