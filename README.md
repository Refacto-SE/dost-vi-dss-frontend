# Next.js Frontend - DOST VI DSS Project

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

---

## Getting Started (Local Development)

First, run the development server locally (fast refresh included):

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

---

## Running with Docker

We provide a Docker setup to run the frontend in a containerized environment. This ensures consistency across all machines and matches the production environment.

> **Note:** Docker must be installed on your machine to run the following commands.
> You can download Docker Desktop here: [https://www.docker.com/get-started](https://www.docker.com/get-started)

### **1. Build the Docker image**

Run this in the root of the frontend repo:

```bash
docker build -t dost-vi-dss-frontend .
```

This will create a Docker image named `dost-vi-dss-frontend`.

---

### **2. Run the Docker container**

After building the image, start a container:

```bash
docker run -p 3000:3000 dost-vi-dss-frontend
```

- This maps **container port 3000** to **localhost:3000**
- Open [http://localhost:3000](http://localhost:3000) to see your app running in the container.

---

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Next.js GitHub repository](https://github.com/vercel/next.js) - feedback and contributions welcome.

---

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

💡 **Tip for team members:**

- You don’t need Node.js installed if you’re using Docker — the container already includes Node.js and all dependencies.
- For CI/CD and production, we use Docker images so the system runs consistently across servers.
