Education Center CRM

A backend system for managing education centers, branches, staff, and educational resources.

About the Project

Education Center CRM is a REST API application built with NestJS and TypeScript. It is designed to manage the main operations of an education center through a modular backend architecture.

Technologies

- Node.js
- NestJS
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Redis (planned)
- Swagger
- Git & GitHub

Features

- User authentication and authorization
- Role-based access control
- Center management
- Branch management
- Staff management
- Course management
- Room management
- Creator management
- DTO validation
- REST API
- API documentation with Swagger

Project Modules

Module| Description
Auth| Authentication and authorization
Centers| Education center management
Branch| Branch management
Creator| Creator management
Rooms| Room management
Courses| Course management
Staff| Staff management

Installation

Clone the repository:

git clone https://github.com/abdullohsolihov/crm.git

Navigate to the project directory:

cd crm

Install dependencies:

npm install

Create a ".env" file in the root directory and configure the required environment variables.

Running the Application

Development mode:

npm run start:dev

Production mode:

npm run start:prod

API Documentation

Swagger documentation is available at:

http://localhost:3000/swagger

API global prefix:

/api/v1

Project Structure

src/
├── common/
├── core/
├── modules/
│   ├── auth/
│   ├── centers/
│   ├── branch/
│   ├── creator/
│   ├── rooms/
│   ├── courses/
│   └── staff/
├── app.module.ts
└── main.ts

prisma/
└── schema.prisma

Developer

Abdulloh Solihov

- GitHub: "abdullohsolihov" (https://github.com/abdullohsolihov)
- Email: abdullohsolihov@gmail.com

Project Status

The project is under active development.
