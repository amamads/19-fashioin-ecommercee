'use server'

import db from "@/db";
import { auth } from "@/lib/auth";

const users = [
    {
        name: "amamads",
        email: "amir.1rpm@gmail.com",
        password: "amir1385"
    },
    {
        name: "Emma Watson",
        email: "user1@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "John Doe",
        email: "user2@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "Olivia Smith",
        email: "user3@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "David Miller",
        email: "user4@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "Sophia Jones",
        email: "user5@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "James Wilson",
        email: "user6@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "Emily Taylor",
        email: "user7@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "Michael Brown",
        email: "user8@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "Ava Davies",
        email: "user9@gmail.com",
        password: "UserPass1234!"
    },
    {
        name: "Daniel Evans",
        email: "user10@gmail.com",
        password: "UserPass1234!"
    }
];

export async function seedUser() {
    console.log("🧹 Cleaning up old auth data...");

    await db.session.deleteMany();
    await db.account.deleteMany();
    await db.review.deleteMany();
    await db.user.deleteMany();

    for (const user of users) {

        await auth.api.signUpEmail({
            body: {
                email: user.email,
                password: user.password,
                name: user.name,
            },
        });
    }

}