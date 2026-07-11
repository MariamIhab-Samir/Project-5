datasource db {
provider = "postgresql"
url = env(DATABASE_URL)
}
generator client {
provider = "prisma-client-js"
}
model User {
id Int @id @default(autoincrement())
name String @unique
email String @unique
age Int
gender String
createdat DateTime @default(now())
Orders Order[]
}
model Product {
id Int @id @default(autoincrement())
title String @unique
description String
price Float
discount Int
stock Int
orderTimes OrderItem[]
marketedat DateTime @default(now())
}
model Order {
id Int @id @default(autoincrement())
userId Int
user User @relation(fields: [userId], references: [id])
createdat DateTime @default(now())
items OrderItem[]
}
model OrderItem {
id Int @id @default(autoincrement())
orderId Int
order Order @relation(fields: [orderId], references: [id])
productId Int
product Product @relation(fields: [productId], references: [id])
quantity Int
}